
export const metadata = {
    title: "About Us | PURE PASSION SPORTS"
};

export default function AboutPage() {
    return (
        <main style={{ paddingTop: '100px', minHeight: '80vh' }}>
            <div className="container">
                <h1>Who We <span className="text-gradient">Are</span></h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginTop: '1rem', maxWidth: '800px' }}>
                    Pure Passion Sports was founded with a single mission: to provide the highest quality basketball training and competitive opportunities for athletes of all ages.
                </p>
                <div className="glass-panel" style={{ marginTop: '3rem', padding: '2rem' }}>
                    <h2>Our Mission</h2>
                    <p style={{ marginTop: '1rem' }}>To empower the next generation of athletes through discipline, hard work, and expert guidance.</p>
                </div>
            </div>
        </main>
    );
}
