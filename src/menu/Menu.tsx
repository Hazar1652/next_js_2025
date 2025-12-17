import Link from "next/link";
import styles from "./menu.module.css"

export const Menu = () => {
    return (
        <div className={styles.header}>
            <ul className={styles.ul}>
                <li className={styles.link}><Link href={'/public'}>Home</Link></li>
                <li className={styles.link}><Link href={'/cars'}>Cars</Link></li>
                <li className={styles.link}><Link href={'/create_car'}>Create Car</Link></li>

            </ul>
        </div>
    );
};