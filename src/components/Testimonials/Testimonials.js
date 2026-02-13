
import styles from './Testimonials.module.css';

const testimonials = [
    {
        id: 1,
        name: "Marcus Johnson",
        role: "College Athlete",
        quote: "Pure Passion Sports completely transformed my game. The coaching staff is world-class and the facilities are unmatched.",
        image: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
        id: 2,
        name: "Sarah Davis",
        role: "Parent",
        quote: "My son has improved so much in just one season. The environment is supportive yet competitive. Highly recommend!",
        image: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
        id: 3,
        name: "David Chen",
        role: "Pro Scout",
        quote: "I always look at athletes coming out of this program. They are disciplined, skilled, and ready for the next level.",
        image: "https://randomuser.me/api/portraits/men/67.jpg"
    }
];

const Testimonials = () => {
    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.heading}>SUCCESS <span className="text-gradient">STORIES</span></h2>
                    <p className={styles.subheading}>Hear from our athletes and community</p>
                </div>

                <div className={styles.grid}>
                    {testimonials.map((t) => (
                        <div key={t.id} className={styles.card}>
                            <div className={styles.quote}>"{t.quote}"</div>
                            <div className={styles.author}>
                                <img src={t.image} alt={t.name} className={styles.avatar} />
                                <div>
                                    <div className={styles.name}>{t.name}</div>
                                    <div className={styles.role}>{t.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
