import Navbar from "@/components/Navbar/Navbar";
import Contact from "@/components/Contact/Contact";
import Footer from "@/components/Footer/Footer";
import FloatingSupport from "@/components/FloatingSupport/FloatingSupport";

export default function ContactPage() {
  return (
    // Set padding-top (pt-[88px]) to push content below the fixed navbar
    // Use bg-[#f4f7fe] to match the global page layout
    <main className="relative bg-[#f4f7fe] pt-[88px]">
      <Navbar />
      <Contact />
      <Footer />
      <FloatingSupport />
    </main>
  );
}