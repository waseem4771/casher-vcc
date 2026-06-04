
import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import LogoSlider from "@/components/LogoSlider/LogoSlider";
import Steps from "@/components/Steps/Steps";
import Stats from "../components/Stats/Stats";
import Features from "@/components/Features/Features";
import GiftCards from "@/components/GiftCards/GiftCards";
import FAQ from "@/components/FAQ/FAQ";
import CTABanner from "@/components/CTABanner/CTABanner";
import FloatingSupport from "@/components/FloatingSupport/FloatingSupport"; 
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    // Added pt-[88px] to push content down below the fixed navbar
    // Added bg-[#f4f7fe] to match the page background
    <main className="relative bg-[#f4f7fe] pt-[88px]">
      <Navbar />
      <Hero />
      <LogoSlider />
      <Steps />
      <Stats />
      <Features />
      <GiftCards />
      <FAQ />
      <CTABanner />
      <FloatingSupport />
      <Footer />
    </main>
  );
}