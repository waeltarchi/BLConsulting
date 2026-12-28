import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import Office from "@/components/Office";
import Services from "@/components/Services";
import Commitment from "@/components/Commitment";
import Universities from "@/components/Universities";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import ContactSection from "@/components/ContactSection";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <StatsBar />
      <Services />
      <Commitment />
      <Testimonials />
      <Universities />
      <WhyUs />
      <Office />
      <ContactSection />
    </>
  );
}
