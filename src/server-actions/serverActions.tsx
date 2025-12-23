// src/server-actions/serverActions.ts
'use server';

import { revalidatePath } from "next/cache";
import { ICar } from "@/models/ICar";
import { carService } from "@/services/car.service";


export interface ICarForm {
    brand: string;
    price: number;
    year: number;
}

export const saveAction = async (carData: ICarForm) => {
    try {
        const newCar = await carService.create(carData);
        console.log('CREATED CAR:', newCar);
        revalidatePath('/cars');
        return { success: true, message: 'Car created successfully!' };
    } catch (e: any) {
        console.error("Server Action Error:", e.message);
        return { success: false, message: e.message || 'Failed to save car' };
    }
};

export const getAllCars = async (): Promise<ICar[]> => {
    try {
        return await carService.getAll();
    } catch (error) {
        console.error("Failed to get cars", error);
        return [];
    }
};