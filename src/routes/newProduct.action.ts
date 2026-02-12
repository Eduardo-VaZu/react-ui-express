import type { ActionFunctionArgs } from "react-router-dom";
import { redirect } from "react-router-dom";
import { addProduct } from "../service/ProductService";

export async function action({ request }: ActionFunctionArgs) {
    const formData = await request.formData();
    const data = Object.fromEntries(formData.entries());

    let error = ''
    if (Object.values(data).includes('')) {
        error = 'Todos los campos son obligatorios'
        
    }
    if (error.length) {
        return error
    }
    try {
        await addProduct(data)
        return redirect('/')
        
    } catch (err) {
        const message = err instanceof Error ? err.message : 'Error al agregar producto'
        return message
    }
}
