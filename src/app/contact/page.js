
import styles from './contact.module.css';

export const metadata = {
    title: "Contact Us | PURE PASSION SPORTS"
};

export default function ContactPage() {
    return (
        <main className={styles.container}>
            <div className="container">
                <h1>Get In <span className="text-gradient">Touch</span></h1>
                <div className={styles.grid}>
                    <div className={`glass-panel ${styles.infoSection}`}>
                        <div className={styles.infoBlock}>
                            <h3 className={styles.infoTitle}>Visit Us</h3>
                            <p className={styles.infoText}>1601 Park Commerce Ct, St Cloud, FL 34769</p>
                        </div>

                        <div className={styles.infoBlock}>
                            <h3 className={styles.infoTitle}>Email</h3>
                            <p className={styles.infoText}>info@purepassionsports.com</p>
                        </div>

                        <div className={styles.infoBlock}>
                            <h3 className={styles.infoTitle}>Phone & Hours</h3>
                            <p className={styles.infoText}>407.686.4666</p>
                            <p className={styles.infoText} style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>Mon – Sat 9:00am – 8:00pm</p>
                            <p className={styles.infoText} style={{ fontSize: '0.9rem' }}>Sunday – CLOSED</p>
                        </div>
                    </div>

                    <form className={`glass-panel ${styles.formSection}`}>
                        <h3 className={styles.formTitle}>Send a Message</h3>

                        <div className={styles.inputGroup}>
                            <label htmlFor="name" className={styles.label}>Full Name</label>
                            <input type="text" id="name" className={styles.input} placeholder="Enter your name" />
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="email" className={styles.label}>Email Address</label>
                            <input type="email" id="email" className={styles.input} placeholder="john@example.com" />
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="message" className={styles.label}>Message</label>
                            <textarea id="message" className={styles.textarea} placeholder="How can we help you?" rows="5"></textarea>
                        </div>

                        <button type="submit" className="btn btn-primary">Send Message</button>
                    </form>
                </div>
            </div>
        </main>
    );
}
