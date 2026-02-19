import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Equipment from "@/components/Equipment";
import ROICalculator from "@/components/ROICalculator";
import Portfolio from "@/components/Portfolio";
import Certifications from "@/components/Certifications";
import Testimonials from "@/components/Testimonials";
import QuoteForm from "@/components/QuoteForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <Equipment />
      <ROICalculator />
      <Portfolio />
      <Certifications />
      <Testimonials />
      <QuoteForm />
      <Footer />
    </main>
  );
}
