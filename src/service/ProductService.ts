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
        return products.output
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Error al obtener productos'
        throw new Error(message)
    }
}

export const getProductById = async (id: ProductsType['id']) => {
    try {
        const url = `${import.meta.env.VITE_API_URL}/products/${id}`
        const { data } = await axios.get(url)
        const product = safeParse(ProductSchema, data.product)
        if (!product.success) {
            throw new Error('Error al obtener producto')
        }
        return product.output
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Error al obtener productos'
        throw new Error(message)
    }
}

export const updateProduct = async (id: ProductsType['id'], product: addProductType) => {
    try {
        const rawName = typeof product.name === 'string' ? product.name : ''
        const rawPrice = Number(product.price)
        const result = safeParse(DraftProductSchema, { name: rawName, price: rawPrice })
        const url = `${import.meta.env.VITE_API_URL}/products/${id}`
        if (!result.success) {
            throw new Error('Datos inválidos para producto')
        }
        await axios.put(url, {
            name: result.output.name,
            price: result.output.price
        })
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Error al actualizar producto'
        throw new Error(message)
    }
}

export const deleteProduct = async (id: ProductsType['id']) => {
    try {
        const url = `${import.meta.env.VITE_API_URL}/products/${id}`
        const { data } = await axios.delete(url)
        if (!data.success) {
            throw new Error('Error al eliminar producto')
        }
        return data
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Error al eliminar producto'
        throw new Error(message)
    }
}

export const availabilityProduct = async (id: ProductsType['id']) => {
    try {
        const url = `${import.meta.env.VITE_API_URL}/products/availability/${id}`
        const { data } = await axios.put(url)
        if (!data.success) {
            throw new Error('Error al actualizar disponibilidad producto')
        }
        console.log(data);
        return data
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Error al actualizar disponibilidad producto'
        throw new Error(message)
    }
}