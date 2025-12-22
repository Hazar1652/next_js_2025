'use client'
import {joiResolver} from "@hookform/resolvers/joi";
import {UserValidator} from "@/app/components/userValidator";
import {useForm} from "react-hook-form";

interface IFormProps {
    username: string;
    password: string;
    age: number;
}

const FormComponent = () => {
    const {handleSubmit, register, formState: {errors, isValid}}
        = useForm<IFormProps>({
        mode: 'all',
        resolver: joiResolver(UserValidator)
    });

    const customHandler = (formDataProps: IFormProps) => {
        console.log(formDataProps);
    };
    return (
        <div>
            <form className="form" onSubmit={handleSubmit(customHandler)}>
                <label className="form-field">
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
                    <input
                        type="number"
                        placeholder="Age"
                        {...register('age')}
                    />
                    {errors.age && (
                        <span className="form-error">{errors.age.message}</span>
                    )}
                </label>

                <button className="form-btn" disabled={!isValid}>
                    Send
                </button>
            </form>

        </div>
    )
}
export default FormComponent;
