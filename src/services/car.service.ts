// src/services/car.service.ts
import { ICar } from "@/models/ICar";
const BASE_URL = 'http://185.69.152.209/carsAPI/v1/cars';

export const carService = {
    getAll: async (): Promise<ICar[]> => {
        const response = await fetch(BASE_URL, {
            cache: 'no-store'
        });

        if (!response.ok) {
            throw new Error('Failed to fetch cars');
        }

        return await response.json();
    },

    create: async (data: Partial<ICar>): Promise<ICar> => {
        const response = await fetch(BASE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || 'Failed to create car');
        }

        return await response.json();
    }
};