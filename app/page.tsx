import Courses from "@/components/homePage/courses";
import FAQ from "@/components/homePage/FAQ";
import FitForYouCarousel from "@/components/homePage/FitForYouCarousel";
import GetSection from "@/components/homePage/GetSection";
import GuarenteeSection from "@/components/homePage/GuarenteeSection";
import HeroSection from "@/components/homePage/HeroSection";
import HowItWorks from "@/components/homePage/owItWorks";
import QuizCTA from "@/components/homePage/quickCTA";
import QuizSection from "@/components/homePage/QuizSection";
import QuizSectiontwo from "@/components/homePage/QuizSectiontwo";
import SocialProof from "@/components/homePage/SocialProof";

export default function HomePage() {
  return (
    <>
      {/* hero section */}
      <HeroSection />
      {/* guarantee setion */}
      <GuarenteeSection />
      {/* what you get section */}
      <GetSection />
      {/* courses section */}
      <Courses />
      {/* quick cta section */}
      <QuizCTA />
      {/* how it Works */}
      <HowItWorks />
      {/* fit carousel */}
      <FitForYouCarousel />
      {/* quiz section */}
      <QuizSection />
      {/* social proof */}
      <SocialProof />
      {/* faq */}
      <FAQ />
      {/* quiz section two */}
      <QuizSectiontwo />
    </>
  );
}
