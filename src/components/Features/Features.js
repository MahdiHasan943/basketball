
import styles from './Features.module.css';
import { Trophy, Target, Users, TrendingUp } from 'lucide-react';

const params = [
    {
        icon: <Trophy size={40} className={styles.icon} />,
        title: "Championship Culture",
        description: "Join a winning environment that pushes you to be your best every single day."
    },
    {
        icon: <Target size={40} className={styles.icon} />,
        title: "Elite Training",
        description: "Data-driven training programs designed by former pros and certified coaches."
    },
    {
        icon: <Users size={40} className={styles.icon} />,
        title: "Community",
        description: "Be part of a supportive network of athletes, coaches, and basketball enthusiasts."
    },
    {
        icon: <TrendingUp size={40} className={styles.icon} />,
        title: "Career Pathway",
        description: "Clear development paths from youth leagues to collegiate opportunities."
    }
];

const Features = () => {
    return (
        <section className={`section ${styles.features}`}>
            <div className="container">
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
