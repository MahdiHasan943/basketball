
import styles from './Hero.module.css';
import Link from 'next/link';

const Hero = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.overlay}></div>
            <div className={`container ${styles.content}`}>
                <h1 className={styles.title}>
                    UNLOCK YOUR <br />
                    <span className="text-gradient">TRUE POTENTIAL</span>
                </h1>
                <p className={styles.subtitle}>
                    Elite basketball training in St. Cloud — one-on-one, group, AAU, and more.
                </p>
                <div className={styles.ctaGroup}>
                    <Link href="/join" className="btn btn-primary">Get Your Free Day Pass</Link>
                    <Link href="/programs" className="btn btn-outline">Explore Programs</Link>
                </div>
            </div>
        </section>
    );
};

export default Hero;
