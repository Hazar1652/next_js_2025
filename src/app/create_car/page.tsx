import Form from "next/form";
import {saveAction} from "@/server-actions/serverActions";
import styles from "./CreateCar.module.css";

export default function CreateCar() {
    return (
        <div className={styles.container}>
            <Form action={saveAction} className={styles.formCard}>
                <input
                    type="text"
                    name="brand"
                    placeholder="Enter car's brand"
                    required
                    className={styles.input}
                />
                <input
                    type="number"
                    name="price"
                    placeholder="Enter car's price"
                    required
                    className={styles.input}
                />
                <input
                    type="number"
                    name="year"
                    placeholder="Enter car's year"
                    required
                    className={styles.input}
                />
                <button type="submit" className={styles.button}>
                    send
                </button>
            </Form>
        </div>
    );
}