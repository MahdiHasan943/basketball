
import CallToAction from "@/components/CallToAction/CallToAction";

export const metadata = {
    title: "Private Coaching | Pure Passion Sports",
    description: "One-on-one basketball training customized to your needs."
};

export default function PrivatePage() {
    return (
        <main style={{ paddingTop: '80px' }}>
            {/* Hero Section */}
            <section style={{
                position: 'relative',
                height: '60vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
            }}>
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundImage: 'url(https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=2690&auto=format&fit=crop)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'brightness(0.4)'
                }}></div>
                <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>PRIVATE <span className="text-gradient">COACHING</span></h1>
                    <p style={{ fontSize: '1.25rem', maxWidth: '800px', margin: '0 auto', color: '#e0e0e0' }}>
                        Accelerate your progress with personalized 1-on-1 attention from expert coaches.
                    </p>
                </div>
            </section>

            {/* Content Section */}
            <section className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
                        <div>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Personalized <span className="text-gradient">Plans</span></h2>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.8' }}>
                                Every player is unique. Our private coaching sessions are tailored specifically to your strengths, weaknesses, and goals. Get the dedicated attention you need to take your game to the next level.
                            </p>
                            <div style={{ background: 'var(--surface)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--white)' }}>Why Choose Private Lessons?</h3>
                                <ul style={{ listStyle: 'none', padding: 0 }}>
                                    {[
                                        'Identifies subtle mechanical flaws',
                                        'Builds confidence through repetition',
                                        'Customized drills for your position',
                                        'Mental performance coaching included'
                                    ].map((benefit, i) => (
                                        <li key={i} style={{ marginBottom: '0.75rem', color: 'var(--text-muted)', paddingLeft: '1.5rem', position: 'relative' }}>
                                            <span style={{ position: 'absolute', left: 0, color: 'var(--primary)' }}>✓</span>
                                            {benefit}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        <div className="glass-panel" style={{ padding: '1rem' }}>
                            <img
                                src="https://images.unsplash.com/photo-1574623452334-1e0ac2b3ccb4?q=80&w=1000&auto=format&fit=crop"
                                alt="Private Basketball Coaching"
                                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px' }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            <CallToAction />
        </main>
    );
}
