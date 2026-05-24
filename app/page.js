import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import CaseStudies from "@/components/sections/CaseStudies";
import Stats from "@/components/sections/Stats";
import TechStack from "@/components/sections/TechStack";
import Clients from "@/components/sections/Clients";
import About from "@/components/sections/About";
import Testimonials from "@/components/sections/Testimonials";
import BlogPreview from "@/components/sections/BlogPreview";
import CTABanner from "@/components/sections/CTABanner";
import Contact from "@/components/sections/Contact";
import ChatWidget from "@/components/sections/ChatWidget";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <CaseStudies />
        <TechStack />
        <Clients />
        <About />
        <Testimonials />
        <BlogPreview />
        <CTABanner />
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
