"use client";

import Navigation from "@/components/Navigation";
import Education from "@/components/Education";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import CustomCursor from "@/components/CustomCursor";

export default function EducationPage() {
  return (
    <>
      <ScrollToTop />
      <CustomCursor />
      <Navigation />
      <main className="min-h-screen pt-20">
        <Education />
      </main>
      <Footer />
    </>
  );
}

