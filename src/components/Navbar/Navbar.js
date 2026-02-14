
"use client";
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    PURE<span className="text-gradient">PASSION</span>
                </Link>

                {/* Desktop Menu */}
                <div className={styles.desktopMenu}>
                    <Link href="/about" className={styles.navLink}>About</Link>
                    <Link href="/programs" className={styles.navLink}>All Memberships</Link>
                    <Link href="/events" className={styles.navLink}>Events</Link>
                    <Link href="/#why-us" className={styles.navLink}>Why Us</Link>
                    <Link href="#footer" className={styles.navLink}>Follow Us</Link>
                    <Link href="/contact" className={styles.navLink}>Contact</Link>
                </div>

                <div className={styles.authButtons}>
                    <Link href="/login" className={styles.loginBtn}>Login</Link>
                    <Link href="/join" className={`btn btn-primary ${styles.joinBtn}`}>Get Started</Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button className={styles.menuToggle} onClick={toggleMenu}>
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className={styles.mobileMenu}>
                    <Link href="/about" className={styles.mobileLink} onClick={toggleMenu}>About</Link>
                    <Link href="/programs" className={styles.mobileLink} onClick={toggleMenu}>All Memberships</Link>
                    <Link href="/events" className={styles.mobileLink} onClick={toggleMenu}>Events</Link>
                    <Link href="/#why-us" className={styles.mobileLink} onClick={toggleMenu}>Why Us</Link>
                    <Link href="#footer" className={styles.mobileLink} onClick={toggleMenu}>Follow Us</Link>
                    <Link href="/contact" className={styles.mobileLink} onClick={toggleMenu}>Contact</Link>
                    <div className={styles.mobileAuth}>
                        <Link href="/login" className={styles.mobileLogin}>Login</Link>
                        <Link href="/join" className={`btn btn-primary ${styles.mobileJoin}`}>Get Started</Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
