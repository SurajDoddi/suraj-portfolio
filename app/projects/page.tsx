import Navigation from "@/components/Navigation";
import Projects from "@/components/Projects";
import CustomCursor from "@/components/CustomCursor";
import Chatbot from "@/components/Chatbot";
import ScrollToTop from "@/components/ScrollToTop";

export default function ProjectsPage() {
  return (
    <>
      <ScrollToTop />
      <CustomCursor />
      <Navigation />
      <main className="pt-20">
        <Projects />
      </main>
      <Chatbot />
    </>
  );
}