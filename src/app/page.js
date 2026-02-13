
import Hero from "@/components/Hero/Hero";
import Programs from "@/components/Programs/Programs";
import Features from "@/components/Features/Features";
import Testimonials from "@/components/Testimonials/Testimonials";
import CallToAction from "@/components/CallToAction/CallToAction";

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <Programs />
      <Testimonials />
      <CallToAction />
    </main>
  );
}
