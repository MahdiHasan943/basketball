
export const metadata = {
    title: "Shop | PURE PASSION SPORTS"
};

export default function ShopPage() {
    return (
        <main style={{ paddingTop: '100px', minHeight: '80vh', textAlign: 'center' }}>
            <div className="container">
                <h1>Official <span className="text-gradient">Merch</span></h1>
                <p style={{ marginTop: '1rem', fontSize: '1.2rem' }}>Coming Soon. Gear up with the elite.</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
                    {[1, 2, 3, 4].map((item) => (
                        <div key={item} className="glass-panel" style={{ padding: '2rem', height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <p style={{ color: 'var(--text-muted)' }}>Product Placeholder</p>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
