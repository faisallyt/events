import HeroSection from "@/components/home/HeroSection";
import EventCategories from "@/components/home/EventCategories";
import CustomizationShowcase from "@/components/home/CustomizationShowcase";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials";
import FAQSection from "@/components/home/FAQSection";

export const metadata = {
  title: "EventVista - Premier Event Management in Delhi NCR",
  description:
    "Plan your dream event with Delhi NCR's most trusted event management platform. 100% customizable weddings, corporate events, and celebrations. Free quote in 20 minutes!",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <EventCategories />
      <CustomizationShowcase />
      <WhyChooseUs />
      <Testimonials />
      <FAQSection />
    </>
  );
}
