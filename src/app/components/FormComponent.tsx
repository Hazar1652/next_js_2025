'use client'

import { useForm } from "react-hook-form";
import { joiResolver } from "@hookform/resolvers/joi";
import {UserValidator} from "@/app/components/userValidator";
import {registerUser} from "@/app/components/registerAction";


interface IFormProps {
    username: string;
    password: string;
    age: number;
}

const FormComponent = () => {
    const {
        handleSubmit,
        register,
        formState: { errors, isValid, isSubmitting },
        reset
    } = useForm<IFormProps>({
        mode: 'all',
        resolver: joiResolver(UserValidator)
    });

    const customHandler = async (data: IFormProps) => {
        // Викликаємо серверну дію
        const result = await registerUser(data);

        if (result.success) {
            alert("Success: " + result.message);
            reset(); // Очистити форму
        } else {
            alert("Error: " + result.message);
        }
    };

    return (
        <div>
            <form className="form" onSubmit={handleSubmit(customHandler)}>
                <label className="form-field">
                    <div>Username</div>
                    <input
                        type="text"
                        placeholder="Username"
                        {...register('username')}
                    />
                    {errors.username && (
                        <span className="form-error">{errors.username.message}</span>
                    )}
                </label>

                <label className="form-field">
                    <div>Password</div>
                    <input
                        type="password"
                        placeholder="Password"
                        {...register('password')}
                    />
                    {errors.password && (
                        <span className="form-error">{errors.password.message}</span>
                    )}
                </label>

                <label className="form-field">
                    <div>Age</div>
                    <input
                        type="number"
                        placeholder="Age"
                        {...register('age', { valueAsNumber: true })}
                    />
                    {errors.age && (
                        <span className="form-error">{errors.age.message}</span>
                    )}
                </label>

                <button className="form-btn" disabled={!isValid || isSubmitting}>
                    {isSubmitting ? 'Sending...' : 'Send'}
                </button>
            </form>
        </div>
    )
}

export default FormComponent;