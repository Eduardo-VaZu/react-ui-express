import { NavLink, useLoaderData } from 'react-router-dom'
import type { ProductsType} from '../types'
import CarProduct from '../components/CarProduct'
export default function Products() {
    const { products } = useLoaderData() as { products: ProductsType[] }
    return (
        <>
            <div className="flex justify-between">
                <h2 className="text-3xl font-bold text-slate-800">Productos</h2>

                <NavLink to="producto/nuevo" className="bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200">
                    Agregar producto
                </NavLink>

            </div>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((p) => (
                    <CarProduct
                        key={p.id}
                        {...p}
                    />
                ))}
            </div>
        </>
    )
}
