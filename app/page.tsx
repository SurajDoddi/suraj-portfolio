"use client";

import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Achievements from "@/components/Achievements";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import ScrollToTop from "@/components/ScrollToTop";
import Chatbot from "@/components/Chatbot";
import CustomCursor from "@/components/CustomCursor";

export default function Home() {
  return (
    <>
      <ScrollToTop />
      <CustomCursor />
      <Navigation />
      <main className="min-h-screen">
        <Hero />
      </main>
      <Chatbot />
    </>
  );
}

