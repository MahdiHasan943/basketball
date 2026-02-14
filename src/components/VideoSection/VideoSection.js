
import styles from './VideoSection.module.css';

const VideoSection = () => {
    return (
        <section className={styles.section}>
            <div className="container">
                <h2 className={styles.title}>WATCH OUR VIDEO</h2>
                <p className={styles.description}>
                    Join St. Cloud’s most passionate youth basketball community — where fun meets growth.
                </p>

                <div className={styles.videoWrapper}>
                    <video
                        className={styles.video}
                        controls
                        playsInline
                        src="https://assets.cdn.filesafe.space/3FH2j26nsP1RN82tgRCy/media/68e966755db7d64cca712b43.mp4"
                    >
                        Your browser does not support the video tag.
                    </video>
                </div>
            </div>
        </section>
    );
};

export default VideoSection;
