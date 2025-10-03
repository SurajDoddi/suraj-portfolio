import Navigation from "@/components/Navigation";
import About from "@/components/About";
import CustomCursor from "@/components/CustomCursor";
import Chatbot from "@/components/Chatbot";
import ScrollToTop from "@/components/ScrollToTop";

export default function AboutPage() {
  return (
    <>
      <ScrollToTop />
      <CustomCursor />
      <Navigation />
      <main className="pt-20">
        <About />
      </main>
      <Chatbot />
    </>
  );
}