
import Programs from "@/components/Programs/Programs";

export const metadata = {
    title: "Training Programs | PURE PASSION SPORTS",
    description: "Explore our elite basketball training programs."
};

export default function ProgramsPage() {
    return (
        <main style={{ paddingTop: '80px' }}>
            <div className="container" style={{ padding: '4rem 2rem 0' }}>
                <h1>Available <span className="text-gradient">Programs</span></h1>
                <p style={{ maxWidth: '600px', margin: '1rem 0 3rem', color: 'var(--text-muted)' }}>
                    Choose the right path for your development. We offer year-round training, summer camps, and competitive leagues.
                </p>
            </div>
            <Programs />
        </main>
    );
}
