'use client'
import {joiResolver} from "@hookform/resolvers/joi";
import {UserValidator} from "@/app/components/userValidator";
import {useForm} from "react-hook-form";
interface IFormProps {
    username: string;
    password: string;
    age: number;
}

const FormComponent =  ()=>{
    const {handleSubmit, register, formState:{errors, isValid}}
    = useForm<IFormProps>({
        mode:'all',
        resolver: joiResolver(UserValidator)
    });

    const customHandler = (formDataProps: IFormProps) => {
      console.log(formDataProps);
    };
    return (
        <div>
            <form onSubmit={handleSubmit(customHandler)}>
                <label>
                    <input type="text" {...register('username')}/>
                    {errors.username && <div>{errors.username.message}</div>}
                </label>
                <label>
                    <input type="text" {...register('password')}/>
                    {errors.password && <div>{errors.password.message}</div>}
                </label>
                <label>
                    <input type="number" {...register('age')}/>
                    {errors.age && <div>{errors.age.message}</div>}
                </label>
                <button disabled={!isValid}>Send</button>
            </form>
        </div>
    )
}
export default FormComponent;
