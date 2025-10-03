import Navigation from "@/components/Navigation";
import Skills from "@/components/Skills";
import CustomCursor from "@/components/CustomCursor";
import Chatbot from "@/components/Chatbot";
import ScrollToTop from "@/components/ScrollToTop";

export default function SkillsPage() {
  return (
    <>
      <ScrollToTop />
      <CustomCursor />
      <Navigation />
      <main className="pt-20">
        <Skills />
      </main>
      <Chatbot />
    </>
  );
}