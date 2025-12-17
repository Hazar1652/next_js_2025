'use server';

import {ICar} from "@/models/ICar";
import {revalidatePath} from "next/cache";

export const saveAction = async (formData: FormData):Promise<void> => {
    const car = {
        brand: String(formData.get('brand')),
        price: Number(formData.get('price')),
        year: Number(formData.get('year')),
    };

    const response = await fetch(
        'http://185.69.152.209/carsAPI/v1/cars',
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(car),
            cache: 'no-store',
        }
    );

    if (!response.ok) {
        const text = await response.text();
        console.error('STATUS:', response.status);
        console.error('RESPONSE:', text);
        throw new Error('Помилка при збереженні');
    }

    const data = await response.json();
    console.log('CREATED CAR:', data);
    revalidatePath('/cars');
};


export const getAllCars = async ():Promise<ICar[]> => {
    const response = await fetch(
        'http://185.69.152.209/carsAPI/v1/cars',
    );
    const cars = await response.json();
    return cars;
};

