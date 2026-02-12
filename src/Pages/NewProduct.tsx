import { Form, NavLink, useActionData } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";

export default function NewProduct() {

    const error = useActionData()
    const errorMessage = typeof error === 'string' ? error : undefined

    return (
        <>
            <div className="flex justify-between">
                <h2 className="text-3xl font-bold text-slate-800">Registrar nuevo producto</h2>

                <NavLink to="/" className="bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200">
                    Regresar a productos
                </NavLink>

            </div>

            {errorMessage && <ErrorMessage key={errorMessage}>
                {errorMessage}
            </ErrorMessage>
            }
            <Form
                className="mt-10 bg-white rounded-xl border-zinc-800 shadow-lg p-8 max-w-6xl mx-auto"
                method="POST"
            >
                <div className="mb-6">
                    <label
                        className="block text-slate-700 font-semibold mb-2"
                        htmlFor="name"
                    >
                        Nombre del Producto
                    </label>
                    <input
                        id="name"
                        type="text"
                        className="mt-1 block w-full p-4 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                        placeholder="Ej: Camiseta de algodón"
                        name="name"
                    />
                </div>

                <div className="mb-6">
                    <label
                        className="block text-slate-700 font-semibold mb-2"
                        htmlFor="price"
                    >
                        Precio
                    </label>
                    <input
                        id="price"
                        type="number"
                        step="0.01"
                        min="0"
                        className="mt-1 block w-full p-4 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                        placeholder="Ej: 199.99"
                        name="price"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                >
                    Registrar Producto
                </button>
            </Form>
        </>
    )
}
