import { useNavigate, useFetcher } from "react-router-dom";
import type { ProductsType } from "../types";

export default function CarProduct(prod: ProductsType) {
    const navigate = useNavigate()
    const stateFetcher = useFetcher()
    const deleteFetcher = useFetcher()
    return (
        <>
            <div className="bg-white rounded-xl shadow-md p-6 border border-slate-200">
                <div className="flex items-start justify-between">
                    <h3 className="text-xl font-semibold text-slate-800">{prod.name}</h3>
                    <stateFetcher.Form method="post">
                        <input type="hidden" name="id" value={prod.id} />
                        <input type="hidden" name="_action" value="state" />
                        <button
                            disabled={stateFetcher.state === 'submitting'}
                            className={`px-2 py-1 rounded-full text-xs font-semibold ${prod.availability ? 'bg-green-100 text-green-700 border hover:bg-green-200' : 'bg-red-100 text-red-700 border hover:bg-red-200'}`}>
                            {prod.availability ? 'Disponible' : 'No disponible'}
                        </button>
                    </stateFetcher.Form>
                </div>
                <p className="mt-3 text-2xl font-bold text-indigo-700">${prod.price}</p>
                <div className="mt-4 text-sm text-slate-500">
                    <p>Creado: {prod.createdAt}</p>
                    <p>Actualizado: {prod.updatedAt}</p>
                </div>
                <div className="mt-6 flex gap-3">
                    <button
                        onClick={() => navigate(`producto/${prod.id}/editar`)}
                        className="bg-slate-800 hover:bg-slate-900 text-white font-semibold py-2 px-3 rounded-lg shadow-sm transition-colors">
                        Editar
                    </button>

                    <deleteFetcher.Form method="post">
                        <input type="hidden" name="id" value={prod.id} />
                        <input type="hidden" name="_action" value="delete" />
                        <button
                            type="submit"
                            disabled={deleteFetcher.state === "submitting"}
                            onClick={(e) => {
                                if (!window.confirm("¿Estás seguro de eliminar este producto?")) {
                                    e.preventDefault();
                                }
                            }}
                            className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-3 rounded-lg shadow-sm transition-colors">
                            {deleteFetcher.state === "submitting"
                                ? "Eliminando..."
                                : "Eliminar"}
                        </button>
                    </deleteFetcher.Form>
                </div>
            </div>
        </>)
}
