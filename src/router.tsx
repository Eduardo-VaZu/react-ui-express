import { createBrowserRouter} from 'react-router-dom'
import Layout from './layout/Layout'
import Products from './Pages/Products'
import NewProduct from './Pages/NewProduct'
import EditProduct from './Pages/EditProduct'
import { action as addProductAction } from './routes/newProduct.action'
import { loader as getProductLoader } from './routes/getProduct.loader'
import { loader as editProductLoader, action as updateProductAction } from './routes/updateProduct.loader'
import { action as statProductAction } from './routes/statProduct.action'

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Products />,
                loader: getProductLoader,
                action: statProductAction
            },
            {
                path: 'producto/nuevo',
                element: <NewProduct />,
                action: addProductAction
            },
            {
                path: 'producto/:id/editar',
                element: <EditProduct />,
                loader: editProductLoader,
                action: updateProductAction
            }
        ]
    }
])
