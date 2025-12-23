'use client'

import { useForm } from "react-hook-form";
import { joiResolver } from "@hookform/resolvers/joi";
import { saveAction, ICarForm } from "@/server-actions/serverActions";
import styles from "./CreateCar.module.css";
import {CarValidator} from "@/components/CarValidator";
export default function CreateCar() {
    const {
        register,
        handleSubmit,
        formState: { errors, isValid, isSubmitting },
        reset
    } = useForm<ICarForm>({
        mode: 'all',
        resolver: joiResolver(CarValidator)
    });

    const customHandler = async (data: ICarForm) => {
        const result = await saveAction(data);

        if (result.success) {
            alert("Success: " + result.message);
            reset();
        } else {
            alert("Error: " + result.message);
        }
    };

    return (
        <div className={styles.container}>
            <form className={styles.formCard} onSubmit={handleSubmit(customHandler)}>

                <div style={{ width: '100%' }}>
                    <input
                        type="text"
                        placeholder="Enter car's brand"
                        className={styles.input}
                        {...register('brand')}
                    />
                    {errors.brand && (
                        <div style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>
                            {errors.brand.message}
                        </div>
                    )}
                </div>


                <div style={{ width: '100%' }}>
                    <input
                        type="number"
                        placeholder="Enter car's price"
                        className={styles.input}
                        {...register('price', { valueAsNumber: true })}
                    />
                    {errors.price && (
                        <div style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>
                            {errors.price.message}
                        </div>
                    )}
                </div>


                <div style={{ width: '100%' }}>
                    <input
                        type="number"
                        placeholder="Enter car's year"
                        className={styles.input}
                        {...register('year', { valueAsNumber: true })}
                    />
                    {errors.year && (
                        <div style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>
                            {errors.year.message}
                        </div>
                    )}
                </div>

                <button
                    type="submit"
                    className={styles.button}
                    disabled={!isValid || isSubmitting}
                >
                    {isSubmitting ? 'Sending...' : 'Send'}
                </button>
            </form>
        </div>
    );
}