
import styles from './Programs.module.css';
import { programs } from '@/data/mockData';
import Link from 'next/link';

const Programs = () => {
    return (
        <section className={`section ${styles.programs}`}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.heading}>OUR <span className="text-gradient">PROGRAMS</span></h2>
                    <p className={styles.subheading}>Designed for every level of the game</p>
                </div>

                <div className={styles.grid}>
                    {programs.map((program) => (
                        <div key={program.id} className={styles.card}>
                            <div className={styles.imageWrapper}>
                                <img
                                    src={program.image}
                                    alt={program.title}
                                    className={styles.imagePlaceholder}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover'
                                    }}
                                />
                                <div className={styles.category}>{program.category}</div>
                            </div>
                            <div className={styles.content}>
                                <h3 className={styles.title}>{program.title}</h3>
                                <p className={styles.description}>{program.description}</p>
                                <ul className={styles.features}>
                                    {program.features.map((feature, i) => (
                                        <li key={i}>{feature}</li>
                                    ))}
                                </ul>
                                <div className={styles.footer}>
                                    <span className={styles.price}>{program.price}</span>
                                    <Link href={`/programs`} className={styles.link}>
                                        Details &rarr;
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Programs;
