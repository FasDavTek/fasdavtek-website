export const post = {
  slug: "building-a-multi-platform-licensing-system-from-scratch",
  title: "Building a Multi-Platform Licensing System from Scratch: Decisions, Trade-offs, and Lessons",
  excerpt:
    "When you're building a system that will handle government licenses for thousands of Nigerian citizens, every architecture decision matters. This is a technical walk-through of how we approached it.",
  date: "2025-04-22",
  dateDisplay: "April 22, 2025",
  readTime: "12 min read",
  category: "Engineering Deep Dive",
  categoryColor: "#F46B00",
  image: "/images/blog/licensing-platform.svg",
  author: "FasDavTek Team",
  content: `
# Building a Multi-Platform Licensing System from Scratch: Decisions, Trade-offs, and Lessons

Building a digital licensing platform sounds like a well-defined problem. It isn't. When you sit down to architect a system that handles government and professional licenses for thousands of Nigerian citizens, you discover that every seemingly simple requirement hides a web of edge cases, infrastructure constraints, and compliance considerations that no spec document captures.

This is a technical account of the decisions we made while building a production licensing system, why we made them, and what we'd do differently.

## The Problem Statement, Properly Framed

The surface-level requirement is: citizens need to apply for licenses digitally. But properly framed, the requirement is:

- Citizens must be able to apply, pay, track, and receive licenses entirely from a mobile phone
- Licensing bodies must be able to receive, review, approve, reject, and manage applications from a web browser
- The entire system must be auditable every action by every actor, timestamped and retrievable
- Payment must be integrated with Nigerian banking infrastructure (Paystack, USSD, bank transfer, virtual accounts)
- Documents must be stored securely and accessible only to authorised parties for limited time windows
- The system must handle multiple license types, each with different document requirements and fee structures

This is not a CRUD application with a nice UI. It's a workflow automation system with complex state management, payment orchestration, and document handling.

## Architecture Decisions

### Clean Architecture and Why It Mattered

We built the backend on .NET 9 using Clean Architecture principles: a Core layer (domain models, business logic, interfaces), an Infrastructure layer (database, external services, storage), and an API layer (controllers, middleware, request/response models).

The decision to invest in this structure had a concrete justification: licensing requirements change. A new license type, a new fee structure, a new payment method these are not hypothetical future changes. They are certain future changes in a government-adjacent system. Clean Architecture meant adding a new license type was a matter of adding data and configuration, not rewriting domain logic. Adding a new payment method meant implementing a new infrastructure adapter, not modifying core business rules.

For a system with a single developer team working under pressure, this boundary discipline was the difference between a codebase you can reason about at 11pm and one you can't.

### PostgreSQL over MongoDB and the Entity Framework Trade-off

The data in a licensing system is deeply relational. An application belongs to a user, references a license type, has multiple documents, has payment records, and has a status history. Trying to model this in a document database would either require constant joins via application code or result in deeply nested documents that become impossible to query.

PostgreSQL with Entity Framework Core 9 was the right call. We used versioned SQL migrations (V1 through V5 across the project) to manage schema evolution. The migration history became a useful record of how the data model evolved which turned out to be valuable when debugging state anomalies.

The Entity Framework trade-off: it abstracts SQL well but adds complexity for performance-critical queries. Where performance mattered (dashboard aggregations, application list queries with filters), we bypassed EF and wrote raw SQL via \`DbContext.Database.SqlQueryRaw\`. Knowing when to use and when to bypass an ORM is a skill that distinguishes senior engineers from intermediate ones.

### Redis for OTP Not the Database

Our authentication flow uses phone-number OTP. A 6-digit code is generated, sent via SMS (Brevo), and must be verified within 5 minutes. The code expires after 3 failed attempts.

The wrong approach: store OTPs in the database with a \`expires_at\` timestamp. This works but requires database writes and reads on every authentication attempt, and requires a cleanup job for expired records.

The right approach: Redis with a 5-minute TTL. OTP is stored with \`SET key value EX 300\`. On verification, the code is checked and immediately deleted (\`DEL key\`). Expiry is handled by Redis automatically. No cleanup job. No database rows. The in-memory read/write latency is negligible.

The same pattern applies to rate limiting: we use Redis sorted sets to track failed attempts per phone number, with a sliding window TTL that resets on success.

### Document Storage Architecture AWS S3 + CloudFront with RSA Pre-signed URLs

This was the most architecturally sensitive component. Users upload sensitive documents NIN slips, birth certificates, professional qualifications. These must be:

- Stored durably (not on the application server's filesystem)
- Encrypted at rest
- Never publicly accessible
- Accessible to authorised parties (reviewers) for limited time windows
- Retrievable by the citizen who uploaded them

Our solution:
- Upload to a private S3 bucket in \`af-south-1\` (Cape Town lowest latency from Nigeria) via a pre-signed upload URL valid for 10 minutes
- Store only the S3 object key in the database never a URL
- Serve downloads via CloudFront signed URLs (RSA key pair, 15-minute validity) generated on demand

The CloudFront private key handling in a Dockerised CI/CD environment was the most operationally complex part of the project. The private key cannot be committed to the repository. It must be available at runtime. Our solution: store it as a GitLab CI/CD variable, write it to a temp file during container startup, read it via \`IConfiguration\`, and delete it after CloudFront service initialisation. This is the kind of operational detail that never appears in architecture diagrams but costs hours when you get it wrong.

### Payment Architecture Paystack + Dedicated Virtual Accounts

Nigerian payment infrastructure has some unique properties that Western payment frameworks don't account for:

- **USSD payments** are common not everyone has a card or mobile banking app
- **Bank transfers** are preferred by many users for larger amounts
- **Virtual bank accounts** (DVA) are a Nigerian-specific payment pattern: every user can be assigned a permanent virtual account number that they fund by bank transfer

We integrated all of these via Paystack. The architectural pattern:
- On first wallet access, create a Paystack customer and provision a dedicated virtual account
- Store the DVA details (bank name, account number) against the user's wallet
- For card payments: tokenise the card (₦0.50 charge, refunded) and store the Paystack authorization code for reuse
- All Paystack webhooks are verified by signature before processing, and made idempotent by reference ID duplicate webhooks are safe to receive

The wallet abstraction is important: from the user's perspective, they have one balance. The platform handles the complexity of multiple funding methods behind a single interface.

### CI/CD GitLab Pipelines to Docker on VPS

We chose GitLab CI/CD over GitHub Actions primarily because the client's existing infrastructure was GitLab-hosted. The pipeline:

1. Builds a Docker image from the .NET application
2. Pushes to GitLab's container registry
3. SSH's into the VPS and pulls the new image
4. Recreates the container with \`docker compose up -d --no-deps --build api\`
5. Runs migration on startup via Entity Framework's \`Database.MigrateAsync()\`

The last point is worth expanding. Running migrations on startup rather than as a separate CI step has a trade-off: a bad migration will fail the container startup, but it's visible immediately and rollback is manual. We accepted this for simplicity. In a higher-stakes production environment, a separate migration step with a smoke test gate would be safer.

nginx sits in front of the container as a reverse proxy, handling SSL termination via Certbot. This is a standard pattern but requires careful configuration of the \`X-Forwarded-For\` header for accurate IP logging.

## State Machine Design The Application Lifecycle

The most complex domain logic in the system is the application lifecycle. An application moves through states, and the rules for which states it can transition to, who can trigger those transitions, and what side effects occur are business-critical.

We modelled this as an explicit state machine with the following states:
\`Draft → Submitted → InReview → PendingDocuments → Approved → Rejected → LicenseIssued\`

Key rules:
- \`PendingDocuments\` is triggered by a reviewer marking at least one document as Rejected not the whole application
- When the citizen re-uploads all rejected documents, the application transitions back to \`InReview\` automatically it does not require officer action to re-enter the queue
- \`LicenseIssued\` is a terminal state license issuance generates the license record and triggers a notification
- \`Rejected\` (full application rejection) is also terminal

Making these rules explicit in code rather than implicit in a series of conditional update queries meant that violations were impossible rather than just discouraged. The state transition is validated in the domain layer, not the controller.

## What We'd Do Differently

**More aggressive caching on the dashboard.** The dashboard API aggregates wallet balance, active applications, license cards, and activity feed in a single call. Under load, this becomes expensive. We should have designed a write-through cache from the start rather than adding it later.

**Separate the notification service earlier.** Email (Brevo) and SMS (also Brevo) started as inline calls. As the flow complexity grew, we refactored to a notification service with a queue. We should have done this from the start.

**Mobile offline mode.** The citizen app has no offline capability. For users on intermittent connections a real constraint in many parts of Nigeria being able to draft an application offline and submit when connected would significantly improve completion rates. This would require local SQLite storage and a sync mechanism that we chose not to build in Phase 1.

## Conclusion

Multi-platform enterprise systems are hard not because the individual components are complex, but because the integration surface is large and the edge cases compound. Every decision auth, storage, payments, deployment has downstream implications for security, cost, and maintainability.

The lesson we reinforce with every project: invest in the foundations. Clean Architecture, explicit state machines, idempotent webhooks, and a robust deployment pipeline are not premature optimisation. They're the difference between a system that's a pleasure to maintain and one that becomes technical debt before it launches.

---

*This post describes architectural patterns from a production system built by FasDavTek. Specific implementation details have been generalised where appropriate. If you're designing a similar system and want to discuss the trade-offs, [reach out](/contact).*
  `,
};
