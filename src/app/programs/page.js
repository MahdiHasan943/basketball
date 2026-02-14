import Programs from "@/components/Programs/Programs";
import CallToAction from "@/components/CallToAction/CallToAction";

export const metadata = {
    title: "Memberships & Training | PURE PASSION SPORTS",
    description: "Explore our memberships and training options."
};

export default function ProgramsPage() {
    return (
        <main style={{ paddingTop: '80px' }}>
            <div className="container" style={{ padding: '4rem 2rem 0' }}>
                <h1>Our <span className="text-gradient">Memberships</span></h1>
                <p style={{ maxWidth: '600px', margin: '1rem 0 3rem', color: 'var(--text-muted)' }}>
                    Unlock your true potential with our membership options. From recreational leagues to elite training commitments, we have a plan for every athlete.
                </p>
            </div>
            <div className="container" style={{ padding: '0 2rem 4rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                    <a href="/programs/skills" className="glass-panel" style={{ padding: '2rem', textAlign: 'center', textDecoration: 'none', color: 'inherit', display: 'block', transition: 'transform 0.3s' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Skill Development</h3>
                        <p style={{ color: 'var(--text-muted)' }}>Master the fundamentals.</p>
                    </a>
                    <a href="/programs/camps" className="glass-panel" style={{ padding: '2rem', textAlign: 'center', textDecoration: 'none', color: 'inherit', display: 'block', transition: 'transform 0.3s' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Summer Camps</h3>
                        <p style={{ color: 'var(--text-muted)' }}>Intensive & fun training.</p>
                    </a>
                    <a href="/programs/leagues" className="glass-panel" style={{ padding: '2rem', textAlign: 'center', textDecoration: 'none', color: 'inherit', display: 'block', transition: 'transform 0.3s' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Youth Leagues</h3>
                        <p style={{ color: 'var(--text-muted)' }}>Compete & grow.</p>
                    </a>
                    <a href="/programs/private" className="glass-panel" style={{ padding: '2rem', textAlign: 'center', textDecoration: 'none', color: 'inherit', display: 'block', transition: 'transform 0.3s' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Private Coaching</h3>
                        <p style={{ color: 'var(--text-muted)' }}>1-on-1 personalized plans.</p>
                    </a>
                </div>
            </div>
            <Programs />
            <CallToAction />
        </main>
    );
}
