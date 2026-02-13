
import styles from './dashboard.module.css'; // Reusing styles for simplicity or create a new one if needed

export default function DashboardPage() {
    return (
        <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Next Session</h3>
                    <p style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Tomorrow, 4:00 PM</p>
                    <span className="text-secondary" style={{ fontSize: '0.85rem' }}>Elite Skills - Court 1</span>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Active Program</h3>
                    <p style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Elite Skills Academy</p>
                    <span className="text-gradient" style={{ fontSize: '0.85rem' }}>Week 4 of 12</span>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Performance Score</h3>
                    <p style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>88.5</p>
                    <span style={{ color: '#4caf50', fontSize: '0.85rem' }}>+2.4 pts this week</span>
                </div>
            </div>

            <h3 style={{ marginBottom: '1rem' }}>Upcoming Schedule</h3>
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
                {/* Mock Schedule List */}
                {[1, 2, 3].map((item) => (
                    <div key={item} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderBottom: '1px solid var(--border)' }}>
                        <div>
                            <p style={{ fontWeight: '600' }}>Shooting Drills</p>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Coach Carter • 1 hr</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <p style={{ fontWeight: '600' }}>Jul {14 + item}</p>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>4:00 PM</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
