import nodemailer from "nodemailer";

export async function POST(request) {
  try {
    const { name, email, message, company } = await request.json();

    if (!name || !email || !message) {
      return Response.json({ error: "All fields are required." }, { status: 400 });
    }

    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.warn("SMTP not configured — contact form submission logged only.");
      console.log("Contact form submission:", { name, email, company, message });
      return Response.json({ success: true }, { status: 200 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json({ error: "Invalid email address." }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"FasDavTek Contact" <${process.env.SMTP_USER}>`,
      to: "info@fasdavtek.com",
      replyTo: email,
      subject: `New project enquiry from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #050A0A; color: #FFFFFF; padding: 40px; border-radius: 12px;">
          <div style="border-bottom: 2px solid #F46B00; padding-bottom: 20px; margin-bottom: 30px;">
            <h1 style="color: #F46B00; font-size: 24px; margin: 0;">New Project Enquiry</h1>
            <p style="color: #546E7A; margin: 8px 0 0; font-size: 14px;">via fasdavtek.com contact form</p>
          </div>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.1); color: #546E7A; width: 120px; font-size: 14px;">Name</td>
              <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.1); color: #FFFFFF; font-weight: 600;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.1); color: #546E7A; font-size: 14px;">Email</td>
              <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.1);">
                <a href="mailto:${email}" style="color: #F46B00; text-decoration: none;">${email}</a>
              </td>
            </tr>
            ${company ? `<tr>
              <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.1); color: #546E7A; font-size: 14px;">Company</td>
              <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.1); color: #FFFFFF;">${company}</td>
            </tr>` : ""}
          </table>

          <div>
            <p style="color: #546E7A; font-size: 14px; margin-bottom: 12px;">Message</p>
            <div style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 20px; color: #B0BEC5; line-height: 1.7; white-space: pre-wrap;">${message}</div>
          </div>

          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.1); color: #546E7A; font-size: 12px;">
            Reply directly to this email to respond to ${name}.
          </div>
        </div>
      `,
      text: `New enquiry from ${name} (${email})\n\n${message}`,
    });

    return Response.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("Contact form error:", err);
    return Response.json(
      { error: "Failed to send message. Please email info@fasdavtek.com directly." },
      { status: 500 }
    );
  }
}
