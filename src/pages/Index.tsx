import LeadCaptureForm from "@/components/LeadCaptureForm";
import HeroSectionDesktop from "@/components/HeroSectionDesktop";
import HeroSectionMobile from "@/components/HeroSectionMobile";
import ProgramOverview from "@/components/ProgramOverview";
import TransformationSection from "@/components/TransformationSection";
import MiniCTA from "@/components/MiniCTA";
import WhyAIATSection from "@/components/WhyAIATSection";
import MentorsSection from "@/components/MentorsSection";
import AlumniSection from "@/components/AlumniSection";
import AboutSection from "@/components/AboutSection";
import FAQSection from "@/components/FAQSection";
import FinalCTASection from "@/components/Footer";
import Navbar from "@/components/Navbar";

const Index = () => {
  return (
    <div className="">
      <Navbar />

      <div className="hidden md:block">
        <HeroSectionDesktop />
      </div>
      <div className="block md:hidden">
        <HeroSectionMobile />
      </div>

      <ProgramOverview />

      <TransformationSection />

      <MiniCTA />

      {/* <WhyAIATSection /> */}

      <MentorsSection />

      <AlumniSection />

      {/* <AboutSection /> */}

      <FAQSection />

      <FinalCTASection />
    </div>
  );
};

export default Index;
