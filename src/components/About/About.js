
import styles from './About.module.css';

const About = () => {
    return (
        <section className={styles.section} id="about">
            <div className="container">
                <div className={styles.heading}>
                    <span className={styles.highlight}>ABOUT US</span>
                </div>
                <div className={styles.subText}>
                    Years of local experience & Community trust.
                    <br /><br />
                    At Pure Passion, we believe in blending discipline with passion. We emphasize mechanics, footwork, basketball IQ, and the “why” behind each drill. We coach players to be students of the game, not just reactors.
                </div>

                <div className={styles.grid}>
                    <div className={styles.card}>
                        <h3 className={styles.cardTitle}>YEARS OF <span className={styles.highlight}>EXPERIENCE</span></h3>
                        <p className={styles.cardContent}>
                            Sean Mills is the founder and driving force behind Pure Passion Sports LLC (established 2022). With years of competitive experience and coaching insight, Sean is committed to elevating each athlete’s game through deep fundamentals, mental toughness, and strategic development.
                        </p>
                    </div>

                    <div className={styles.card}>
                        <h3 className={styles.cardTitle}>WE ARE <span className={styles.highlight}>LOCAL</span></h3>
                        <p className={styles.cardContent}>
                            Pure Passion Academy isn’t just another basketball program — it’s homegrown. Our roots run deep in the city of St. Cloud, where we train, mentor, and compete alongside the same families, schools, and athletes who make this community great.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
