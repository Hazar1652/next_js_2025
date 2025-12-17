import Form from "next/form";
import {saveAction} from "@/server-actions/serverActions";

export default function CreateCar() {
    return (
        <div>
            <Form action={saveAction}>
                <input type="text" name="brand" required />
                <input type="number" name="price" required />
                <input type="number" name="year" required />
                <button type="submit">send</button>
            </Form>
        </div>
    );
}
