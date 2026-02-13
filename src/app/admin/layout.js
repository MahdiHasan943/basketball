
import Link from 'next/link';
import { Home, Users, BarChart, Settings, LogOut, Layers } from 'lucide-react';
import styles from '../dashboard/dashboard.module.css'; // Reusing styles

export default function AdminLayout({ children }) {
    return (
        <div className={styles.dashboardContainer} style={{ background: '#0e1014' }}>
            <aside className={styles.sidebar} style={{ borderColor: '#333' }}>
                <div className={styles.logo}>
                    <Link href="/">PURE<span style={{ color: '#ffd700' }}>ADMIN</span></Link>
                </div>

                <nav className={styles.nav}>
                    <Link href="/admin" className={`${styles.navItem} ${styles.active}`}>
                        <Home size={20} /> Dashboard
                    </Link>
                    <Link href="/admin/users" className={styles.navItem}>
                        <Users size={20} /> Manage Users
                    </Link>
                    <Link href="/admin/programs" className={styles.navItem}>
                        <Layers size={20} /> Programs
                    </Link>
                    <Link href="/admin/analytics" className={styles.navItem}>
                        <BarChart size={20} /> Analytics
                    </Link>
                    <Link href="/admin/settings" className={styles.navItem}>
                        <Settings size={20} /> Settings
                    </Link>
                </nav>

                <div className={styles.logout}>
                    <Link href="/" className={styles.navItem}>
                        <LogOut size={20} /> Logout
                    </Link>
                </div>
            </aside>

            <main className={styles.mainContent}>
                <header className={styles.header}>
                    <h2>Admin Dashboard</h2>
                    <div className={styles.avatar} style={{ background: '#ffd700', color: '#000' }}>AD</div>
                </header>
                {children}
            </main>
        </div>
    );
}
