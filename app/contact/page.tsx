"use client";

import Navigation from "@/components/Navigation";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import CustomCursor from "@/components/CustomCursor";

export default function ContactPage() {
  return (
    <>
      <ScrollToTop />
      <CustomCursor />
      <Navigation />
      <main className="min-h-screen pt-20">
        <Contact />
      </main>
      <Footer />
    </>
  );
}

