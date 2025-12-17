import {getAllCars} from "@/server-actions/serverActions";
import CarComponent from "./CarComponent";
import styles from "./CarsComponent.module.css";

export default async function CarsComponent() {
    const cars = await getAllCars();

    return (
        <ul className={styles.list}>
            {cars.map((car) => (
                <CarComponent key={car.id} car={car}/>
            ))}
        </ul>
    );
}