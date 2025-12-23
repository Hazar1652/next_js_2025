'use server'

import {UserValidator} from "@/app/components/userValidator";

interface IFormProps {
    username: string;
    password: string;
    age: number;
}

export async function registerUser(formData: IFormProps) {
    const { error, value } = UserValidator.validate(formData);

    if (error) {
        return { success: false, message: error.details[0].message };
    }

    console.log("Saving to DB:", value);

    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true, message: "User created successfully!" };
}