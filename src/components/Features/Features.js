
import styles from './Features.module.css';
import { Trophy, Target, Users, Zap, Award, Heart } from 'lucide-react';

const params = [
    {
        icon: <Trophy size={40} className={styles.icon} />,
        title: "Experienced Coaching",
        description: "Led by Coach Sean Mills and a team of dedicated trainers, we bring years of real basketball experience — from youth development to competitive AAU."
    },
    {
        icon: <Users size={40} className={styles.icon} />,
        title: "Local & Community-Focused",
        description: "We’re proud to call St. Cloud home. Our players, families, and coaches all live and play here — creating a strong, supportive environment."
    },
    {
        icon: <Zap size={40} className={styles.icon} />,
        title: "Modern Facility & Equipment",
        description: "Train like a pro in a clean, safe, and motivating facility equipped with shooting machines, strength tools, and everything needed to push your limits."
    },
    {
        icon: <Target size={40} className={styles.icon} />,
        title: "Skill Development That Works",
        description: "Our sessions are designed to build fundamentals, improve IQ, and develop confidence — not just play time. Every drill has purpose."
    },
    {
        icon: <Award size={40} className={styles.icon} />,
        title: "Programs for Every Level",
        description: "From beginners learning the basics to advanced players preparing for college exposure, Pure Passion offers the perfect path for every athlete."
    },
    {
        icon: <Heart size={40} className={styles.icon} />,
        title: "Character, Discipline & Passion",
        description: "We don’t just train players — we build leaders. Every session is built on respect, teamwork, and passion for the game."
    }
];

const Features = () => {
    return (
        <section className={`section ${styles.features}`} id="why-us">
            <div className="container">
                <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem', fontWeight: '800' }}>
                    WHY <span style={{ background: 'linear-gradient(135deg, var(--secondary), var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>CHOOSE US</span>
                </h2>
                <div className={styles.grid}>
                    {params.map((feature, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.iconWrapper}>
                                {feature.icon}
                            </div>
                            <h3 className={styles.title}>{feature.title}</h3>
                            <p className={styles.description}>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
