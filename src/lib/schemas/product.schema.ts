import { z } from 'zod'

// Schema para producto en lista
export const ProductSchema = z.object({
    id: z.number().int().positive(),
    title: z.string().min(1),
    price: z.number().positive(),
    image: z.string().url(),
    category: z.string().min(1),
    rating: z.number().int().min(1).max(5),
    description: z.string().optional(),
    inStock: z.boolean(),
    stock: z.number().int().nonnegative(),
})

export type Product = z.infer<typeof ProductSchema>

// Schema para especificaciones
export const ProductSpecificationsSchema = z.object({
    material: z.string(),
    weight: z.string(),
    dimensions: z.string(),
    care: z.string(),
    origin: z.string(),
    battery: z.string().optional(),
    connectivity: z.string().optional(),
    movement: z.string().optional(),
})

// Schema para información de envío
export const ShippingInfoSchema = z.object({
    freeShippingThreshold: z.number().positive(),
    standardDelivery: z.string(),
    expressDelivery: z.string(),
    returnPolicy: z.string(),
})

// Schema para producto detallado
export const ProductDetailSchema = z.object({
    id: z.number().int().positive(),
    slug: z.string().min(1),
    title: z.string().min(1),
    price: z.number().positive(),
    image: z.string().url(),
    images: z.array(z.string().url()).min(1),
    category: z.string().min(1),
    rating: z.number().int().min(1).max(5),
    reviews: z.number().int().nonnegative(),
    description: z.string().min(1),
    specifications: ProductSpecificationsSchema,
    shipping: ShippingInfoSchema,
    inStock: z.boolean(),
    stock: z.number().int().nonnegative(),
    sizes: z.array(z.string()).min(1),
    colors: z.array(z.string()).min(1),
})

export type ProductDetail = z.infer<typeof ProductDetailSchema>
export type ProductSpecifications = z.infer<typeof ProductSpecificationsSchema>
export type ShippingInfo = z.infer<typeof ShippingInfoSchema>

// Schema para array de productos
export const ProductsArraySchema = z.array(ProductSchema)

// Schema para objeto de productos detallados (keyed by id)
export const ProductsDetailObjectSchema = z.record(
    z.string(),
    ProductDetailSchema
)
