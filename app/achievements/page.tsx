import Navigation from "@/components/Navigation";
import Achievements from "@/components/Achievements";
import CustomCursor from "@/components/CustomCursor";
import Chatbot from "@/components/Chatbot";
import ScrollToTop from "@/components/ScrollToTop";

export default function AchievementsPage() {
  return (
    <>
      <ScrollToTop />
      <CustomCursor />
      <Navigation />
      <main className="pt-20">
        <Achievements />
      </main>
      <Chatbot />
    </>
  );
}