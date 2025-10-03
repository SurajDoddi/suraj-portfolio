import Navigation from "@/components/Navigation";
import Experience from "@/components/Experience";
import CustomCursor from "@/components/CustomCursor";
import Chatbot from "@/components/Chatbot";
import ScrollToTop from "@/components/ScrollToTop";

export default function ExperiencePage() {
  return (
    <>
      <ScrollToTop />
      <CustomCursor />
      <Navigation />
      <main className="pt-20">
        <Experience />
      </main>
      <Chatbot />
    </>
  );
}