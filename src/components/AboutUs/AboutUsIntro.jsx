import Image from "next/image";
import styles from "./aboutus.module.css";
import khaturiaImg from "../../../public/images/about.jpeg";

const AboutUsIntro = () => {
    return (
        <div className={styles.outerContainer}>
            <div className={styles.imageContainer}>
                <Image 
                    src={khaturiaImg} 
                    alt="Jayesh Khaturia Photography"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 720px"
                    style={{
                        width: '100%',
                        height: 'auto',
                        maxWidth: '720px',
                        objectFit: 'cover'
                    }}
                    priority
                />
            </div>
            <div className={styles.KhaturiaInfo}>
                <h1 className={styles.KhaturiaHeading}>Crafting Memories with Passion</h1>
                <h2>
                    Capturing moments is easy, but capturing the essence of emotions is an art. 
                    With over 750+ weddings shot across the globe, Jayesh Khaturia Photography ensures 
                    that your special day is framed in perfection. <br/> <br/>
                    Our team of skilled photographers 
                    and cinematographers work passionately to bring joy to every couple and their families.
                </h2>
            </div>
        </div>
    );
};

export default AboutUsIntro;
