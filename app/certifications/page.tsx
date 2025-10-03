"use client";

import Navigation from "@/components/Navigation";
import Certifications from "@/components/Certifications";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import CustomCursor from "@/components/CustomCursor";

export default function CertificationsPage() {
  return (
    <>
      <ScrollToTop />
      <CustomCursor />
      <Navigation />
      <main className="min-h-screen pt-20">
        <Certifications />
      </main>
      <Footer />
    </>
  );
}

