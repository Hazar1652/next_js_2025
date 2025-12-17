import {ICar} from "@/models/ICar";
import styles from "./CarComponent.module.css";

interface IProps {
    car: ICar;
}

export default function CarComponent({car}: IProps) {
    return (
        <li className={styles.card}>
            <b>{car.brand}</b>
            <span>{car.year} рік</span>
            <span>{car.price}$</span>
        </li>
    );
}