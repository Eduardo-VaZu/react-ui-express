import * as v from 'valibot'

export const DraftProductSchema = v.object({
    name: v.string(),
    price: v.number(),
})

export const ProductSchema = v.object({
    id: v.number(),
    name: v.string(),
    price: v.string(), 
    availability: v.boolean(),
    createdAt: v.string(),
    updatedAt: v.string(),
})

export const arrayProductsType = v.array(ProductSchema)
export type ProductsType = v.InferOutput<typeof ProductSchema>

