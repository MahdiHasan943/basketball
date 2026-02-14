import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";
import Programs from "@/components/Programs/Programs";
import Features from "@/components/Features/Features";
import Testimonials from "@/components/Testimonials/Testimonials";
import CallToAction from "@/components/CallToAction/CallToAction";
import VideoSection from "@/components/VideoSection/VideoSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Features />
      <Programs />
      <VideoSection />
      <Testimonials />
      <CallToAction />
    </main>
  );
}
