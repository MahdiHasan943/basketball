
import Link from 'next/link';
import { Home, User, Calendar, BarChart2, Settings, LogOut } from 'lucide-react';
import styles from './dashboard.module.css';

export default function DashboardLayout({ children }) {
    return (
        <div className={styles.dashboardContainer}>
            <aside className={styles.sidebar}>
                <div className={styles.logo}>
                    <Link href="/">PURE<span className="text-gradient">PASSION</span></Link>
                </div>

                <nav className={styles.nav}>
                    <Link href="/dashboard" className={`${styles.navItem} ${styles.active}`}>
                        <Home size={20} /> Overview
                    </Link>
                    <Link href="/dashboard/profile" className={styles.navItem}>
                        <User size={20} /> My Profile
                    </Link>
                    <Link href="/dashboard/schedule" className={styles.navItem}>
                        <Calendar size={20} /> Schedule
                    </Link>
                    <Link href="/dashboard/progress" className={styles.navItem}>
                        <BarChart2 size={20} /> Progress
                    </Link>
                    <Link href="/dashboard/settings" className={styles.navItem}>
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
                    <h2>Welcome back, <span className="text-gradient">Athlete</span></h2>
                    <div className={styles.avatar}>JD</div>
                </header>
                {children}
            </main>
        </div>
    );
}
