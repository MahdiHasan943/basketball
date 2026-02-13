
import styles from './Hero.module.css';
import Link from 'next/link';

const Hero = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.overlay}></div>
            <div className={`container ${styles.content}`}>
                <h1 className={styles.title}>
                    UNLEASH YOUR <br />
                    <span className="text-gradient">TRUE POTENTIAL</span>
                </h1>
                <p className={styles.subtitle}>
                    Elite basketball training, competitive leagues, and world-class coaching for athletes who demand excellence.
                </p>
                <div className={styles.ctaGroup}>
                    <Link href="/join" className="btn btn-primary">Start Your Journey</Link>
                    <Link href="/programs" className="btn btn-outline">Explore Programs</Link>
                </div>
            </div>
        </section>
    );
};

export default Hero;
