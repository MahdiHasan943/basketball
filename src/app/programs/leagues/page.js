
import CallToAction from "@/components/CallToAction/CallToAction";

export const metadata = {
    title: "Youth Leagues | Pure Passion Sports",
    description: "Competitive youth basketball leagues for all skill levels."
};

export default function LeaguesPage() {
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
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>YOUTH <span className="text-gradient">LEAGUES</span></h1>
                    <p style={{ fontSize: '1.25rem', maxWidth: '800px', margin: '0 auto', color: '#e0e0e0' }}>
                        Join the competition. Play, compete, and grow in our structured league environment.
                    </p>
                </div>
            </section>

            {/* Content Section */}
            <section className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
                        <div>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Compete & <span className="text-gradient">Excell</span></h2>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.8' }}>
                                Pure Passion Sports Youth Leagues provide a platform for athletes to test their skills in a team setting. We focus on fair play, sportsmanship, and competitive balance.
                            </p>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                <li style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem' }}>
                                    <div style={{ minWidth: '40px', height: '40px', background: 'rgba(0, 184, 212, 0.1)', color: 'var(--secondary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>1</div>
                                    <div>
                                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Developmental Division</h3>
                                        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Perfect for beginners learning organized play.</p>
                                    </div>
                                </li>
                                <li style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem' }}>
                                    <div style={{ minWidth: '40px', height: '40px', background: 'rgba(0, 184, 212, 0.1)', color: 'var(--secondary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>2</div>
                                    <div>
                                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Competitive Division</h3>
                                        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>High-level competition for advanced teams.</p>
                                    </div>
                                </li>
                            </ul>
                            <div style={{ marginTop: '2rem' }}>
                                <a href="/programs" className="btn btn-primary">Join A Team Today</a>
                            </div>
                        </div>
                        <div className="glass-panel" style={{ padding: '1rem' }}>
                            <img
                                src="https://images.unsplash.com/photo-1518063319789-7217e6706b04?q=80&w=1000&auto=format&fit=crop"
                                alt="Youth Basketball League"
                                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px' }}
                            />
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
