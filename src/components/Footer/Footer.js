
import styles from './Footer.module.css';
import Link from 'next/link';

const Footer = () => {
    return (
        <footer className={styles.footer} id="footer">
            <div className={`container ${styles.container}`}>
                <div className={styles.column}>
                    <Link href="/" className={styles.logo}>
                        PURE<span className="text-gradient">PASSION</span>
                    </Link>
                    <p className={styles.description}>
                        Elevating the game through elite training, competitive leagues, and a community dedicated to basketball excellence.
                    </p>
                    <div className={styles.socials}>
                        {/* Icons would go here */}
                    </div>
                </div>

                <div className={styles.column}>
                    <h3>Quick Links</h3>
                    <Link href="/about">About Us</Link>
                    <Link href="/programs">Programs</Link>
                    <Link href="/events">Tournaments</Link>
                    <Link href="/shop">Shop</Link>
                </div>

                <div className={styles.column}>
                    <h3>Programs</h3>
                    <Link href="/programs/skills">Skill Development</Link>
                    <Link href="/programs/camps">Summer Camps</Link>
                    <Link href="/programs/leagues">Youth Leagues</Link>
                    <Link href="/programs/private">Private Coaching</Link>
                </div>

                <div className={styles.column}>
                    <h3>Contact</h3>
                    <p>1601 Park Commerce Ct, St Cloud, FL 34769</p>
                    <p>info@purepassionsports.com</p>
                    <p>407.686.4666</p>
                    <div style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        <p>Mon – Sat 9:00am – 8:00pm</p>
                        <p>Sunday – CLOSED</p>
                    </div>
                </div>
            </div>
            <div className={styles.bottomBar}>
                <p>&copy; {new Date().getFullYear()} Pure Passion Sports. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
