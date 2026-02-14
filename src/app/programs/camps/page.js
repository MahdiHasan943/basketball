
import CallToAction from "@/components/CallToAction/CallToAction";

export const metadata = {
    title: "Summer Camps | Pure Passion Sports",
    description: "Intensive camps focused on skill development and fun."
};

export default function CampsPage() {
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
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>SUMMER <span className="text-gradient">CAMPS</span></h1>
                    <p style={{ fontSize: '1.25rem', maxWidth: '800px', margin: '0 auto', color: '#e0e0e0' }}>
                        Join us for an unforgettable summer of basketball, friendship, and improvement.
                    </p>
                </div>
            </section>

            {/* Content Section */}
            <section className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
                        <div>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Train Like The <span className="text-gradient">Pros</span></h2>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.8' }}>
                                Our Summer Camps are designed for players of all levels. From structured drill sessions to competitive scrimmages, you’ll get the chance to showcase your skills and learn from experienced coaches.
                            </p>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
                                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Daily Drills</h3>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Focused on core fundamentals.</p>
                                </div>
                                <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
                                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Live Gameplay</h3>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Apply what you learn.</p>
                                </div>
                                <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
                                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Guest Speakers</h3>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Learn from college & pro players.</p>
                                </div>
                                <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
                                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Awards</h3>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>MVP, Hustle, and Most Improved.</p>
                                </div>
                            </div>
                        </div>
                        <div className="glass-panel" style={{ padding: '1rem' }}>
                            <img
                                src="https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1000&auto=format&fit=crop"
                                alt="Summer Basketball Camp"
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
