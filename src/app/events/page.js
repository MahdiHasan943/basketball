
export const metadata = {
    title: "Events | PURE PASSION SPORTS"
};

export default function EventsPage() {
    return (
        <main style={{ paddingTop: '100px', minHeight: '80vh' }}>
            <div className="container">
                <h1>Upcoming <span className="text-gradient">Events</span></h1>
                <div style={{ marginTop: '3rem', display: 'grid', gap: '2rem' }}>
                    {[1, 2, 3].map((event) => (
                        <div key={event} className="glass-panel" style={{ padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                            <div>
                                <h3 style={{ fontSize: '1.5rem' }}>Summer 3v3 Classic</h3>
                                <p style={{ color: 'var(--primary)' }}>July {10 + event}, 2024 • Main Court</p>
                                <p style={{ marginTop: '0.5rem', color: 'var(--text-muted)' }}>Registration open for all age groups.</p>
                            </div>
                            <button className="btn btn-outline">Register Now</button>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
