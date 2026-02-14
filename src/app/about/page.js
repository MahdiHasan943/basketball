
import About from "@/components/About/About";
import Features from "@/components/Features/Features";
import Testimonials from "@/components/Testimonials/Testimonials";

export const metadata = {
    title: "About Us | PURE PASSION SPORTS"
};



export default function AboutPage() {
    return (
        <main>
            <div style={{ paddingTop: '100px' }}>
                <About />
                <Features />
                <Testimonials />
            </div>
        </main>
    );
}
