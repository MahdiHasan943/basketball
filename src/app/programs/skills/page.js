
import CallToAction from "@/components/CallToAction/CallToAction";

export const metadata = {
    title: "Skill Development | Pure Passion Sports",
    description: "Master the fundamentals including shooting, dribbling, and defense."
};

export default function SkillsPage() {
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
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>SKILL <span className="text-gradient">DEVELOPMENT</span></h1>
                    <p style={{ fontSize: '1.25rem', maxWidth: '800px', margin: '0 auto', color: '#e0e0e0' }}>
                        Elevate your game with focused training sessions designed to improve every aspect of your performance.
                    </p>
                </div>
            </section>

            {/* Content Section */}
            <section className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
                        <div>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Master The <span className="text-gradient">Fundamentals</span></h2>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.8' }}>
                                Our Skill Development program is the cornerstone of player growth. Whether you are a beginner learning the basics or an advanced player refining your technique, our expert coaches provide personalized instruction to help you succeed.
                            </p>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {['Shooting Mechanics', 'Ball Handling & Control', 'Defensive Footwork', 'Game IQ & Decision Making'].map((item, i) => (
                                    <li key={i} style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{ width: '8px', height: '8px', background: 'var(--primary)', borderRadius: '50%' }}></div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="glass-panel" style={{ padding: '1rem' }}>
                            <img
                                src="https://images.unsplash.com/photo-1574623452334-1e0ac2b3ccb4?q=80&w=1000&auto=format&fit=crop"
                                alt="Basketball Training"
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
