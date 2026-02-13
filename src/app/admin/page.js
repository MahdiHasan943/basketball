
export default function AdminDashboardPage() {
    return (
        <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Total Athletes</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>1,245</p>
                    <span style={{ color: '#4caf50', fontSize: '0.85rem' }}>+12% this month</span>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Monthly Revenue</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>$42,500</p>
                    <span style={{ color: '#4caf50', fontSize: '0.85rem' }}>+8% vs last month</span>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Active Programs</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>8</p>
                    <span className="text-secondary" style={{ fontSize: '0.85rem' }}>All active</span>
                </div>
            </div>

            <h3 style={{ marginBottom: '1rem' }}>Recent Registrations</h3>
            <div className="glass-panel" style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--border)' }}>
                            <th style={{ padding: '1rem' }}>Name</th>
                            <th style={{ padding: '1rem' }}>Program</th>
                            <th style={{ padding: '1rem' }}>Date</th>
                            <th style={{ padding: '1rem' }}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {[
                            { name: "Michael Jordan", program: "Elite Skills", date: "Today", status: "Active" },
                            { name: "LeBron James", program: "Summer League", date: "Yesterday", status: "Pending" },
                            { name: "Kobe Bryant", program: "Pro Camp", date: "2 days ago", status: "Active" },
                        ].map((user, i) => (
                            <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '1rem' }}>{user.name}</td>
                                <td style={{ padding: '1rem' }}>{user.program}</td>
                                <td style={{ padding: '1rem' }}>{user.date}</td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: '4px',
                                        fontSize: '0.8rem',
                                        background: user.status === 'Active' ? 'rgba(76, 175, 80, 0.2)' : 'rgba(255, 152, 0, 0.2)',
                                        color: user.status === 'Active' ? '#4caf50' : '#ff9800'
                                    }}>
                                        {user.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
