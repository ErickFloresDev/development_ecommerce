// Tipo de producto
export interface Product {
  id_random: string
  code_product: string
  name_product: string
  brand_product: string
  category_person: string
  category_product: string
  size: string
  detail_product: string
  price_start: number  // Acepta ambos
  price_end: number     // Acepta ambos
  img_1: string
  img_2: string
  img_3: string
  img_4: string
}

// Tipo para crear producto (sin id_random)
export type CreateProduct = Omit<Product, "id_random">

// Tipo para actualizar producto (usa 'id' en lugar de 'id_random')
export interface UpdateProduct extends Omit<Product, "id_random"> {
  id: string  // Para actualizar, se envía 'id' no 'id_random'
}

// Tipo para respuesta de la API
export interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

export interface CartItem {
  product: Product
  qty: number
  selectedSize: string
}