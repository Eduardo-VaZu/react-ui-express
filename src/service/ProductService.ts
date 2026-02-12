import { safeParse } from 'valibot'
import { arrayProductsType, DraftProductSchema, ProductSchema, type ProductsType } from '../types'
import axios from 'axios'

type addProductType = {
    [k: string]: FormDataEntryValue
}

export const addProduct = async (product: addProductType) => {
    try {
        const rawName = typeof product.name === 'string' ? product.name : ''
        const rawPrice = Number(product.price)
        const result = safeParse(DraftProductSchema, { name: rawName, price: rawPrice })

        const url = `${import.meta.env.VITE_API_URL}/products`
        if (!result.success) {
            throw new Error('Datos inválidos para producto')
        }
        await axios.post(url, {
            name: result.output.name,
            price: result.output.price
        })

    } catch (error) {
        const message = error instanceof Error ? error.message : 'Error al agregar producto'
        throw new Error(message)
    }

}

export const getProducts = async () => {
    try {
        const url = `${import.meta.env.VITE_API_URL}/products`
        const { data } = await axios.get(url)
        const products = safeParse(arrayProductsType, data.products)
        if (!products.success) {
            throw new Error('Error al obtener productos')
        }
        console.log(products);
        return products.output
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Error al obtener productos'
        throw new Error(message)    
    }
}

export const getProductById = async (id: ProductsType['id'] ) => {
    try {
        const url = `${import.meta.env.VITE_API_URL}/products/${id}`
        const { data } = await axios.get(url)
        const product = safeParse(ProductSchema, data.products)
        if (!product.success) {
            throw new Error('Error al obtener productos')
        }
        return product.output
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Error al obtener productos'
        throw new Error(message)    
    }
}
