
import styles from './CallToAction.module.css';
import Link from 'next/link';

const CallToAction = () => {
    return (
        <section className={styles.cta}>
            <div className={styles.overlay}></div>
            <div className={`container ${styles.container}`}>
                <div className={styles.content}>
                    <h2 className={styles.title}>READY TO ELEVATE YOUR GAME?</h2>
                    <p className={styles.text}>
                        Join over 1,000 athletes who have transformed their skills with Pure Passion Sports.
                        Your journey to greatness starts here.
                    </p>
                    <div className={styles.buttons}>
                        <Link href="/join" className="btn btn-primary">Join The Team</Link>
                        <Link href="/contact" className="btn btn-outline" style={{ borderColor: 'white', color: 'white' }}>Contact Us</Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CallToAction;
