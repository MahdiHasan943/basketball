
import styles from './Testimonials.module.css';

const testimonials = [
    {
        id: 1,
        name: "Jane Doe",
        role: "Parent",
        quote: "Enrolling in Pure Passion Sports Academy will be one of the best decisions you will make! The coaches are passionate, knowledgeable, and really focus on skill development. Your child's confidence on the court will soar, and will make great friends too. Highly recommend!",
        image: "https://randomuser.me/api/portraits/women/42.jpg"
    },
    {
        id: 2,
        name: "Laura Tirana",
        role: "Parent",
        quote: "I have 3 boys, My oldest Zacky was always on his PC playing video games... BUT since he started with Coach Sean his whole mindset changed... Dani and Zacky have improved so much since joining... Thank you for setting him on a new path to achieve academically and to focus on his training.",
        image: "https://randomuser.me/api/portraits/women/65.jpg"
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
