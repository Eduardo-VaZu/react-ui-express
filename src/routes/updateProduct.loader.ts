import { redirect, type ActionFunctionArgs, type LoaderFunctionArgs } from "react-router-dom";
import { getProductById, updateProduct } from "../service/ProductService";

export async function loader({ params }: LoaderFunctionArgs) {
    const id = params.id 
    const NumId = Number(id)
    console.log(id);
    const product = await getProductById(NumId)
    console.log(product);
    return {product}
}

export async function action({ request, params }: ActionFunctionArgs) {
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
        const id = Number(params.id)
        await updateProduct(id, data)
        return redirect('/')
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Error al actualizar producto'
        return message
    }


}