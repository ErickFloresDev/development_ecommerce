import type { Product, CreateProduct, UpdateProduct, ApiResponse } from "./types"

// Detectar si estamos en el cliente o servidor
const isClient = typeof window !== "undefined"

// En cliente: usar proxy local para evitar CORS
// En servidor: usar URL directa de Google Apps Script
const PRODUCTS_API_URL = isClient 
  ? "/api/products" 
  : process.env.NEXT_PUBLIC_PRODUCTS_API_URL

// ✅ Obtener todos los productos
export async function getProducts(): Promise<Product[]> {
  try {
    if (!PRODUCTS_API_URL) {
      console.warn("API URL no configurada")
      return []
    }

    const response = await fetch(`${PRODUCTS_API_URL}?ruta=api/v1/producto`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
    })
    
    if (!response.ok) {
      console.error("API fetch failed:", response.status)
      return []
    }
    
    const result = await response.json()
    
    if (result.success && Array.isArray(result.data)) {
      return result.data as Product[]
    }
    
    console.warn("Formato inesperado:", result)
  } catch (error) {
    console.error("Error en getProducts:", error)
  }
  
  return []
}

// ✅ Obtener un solo producto por id
export async function getProductById(id: string): Promise<Product | null> {
  try {
    if (!PRODUCTS_API_URL) {
      console.warn("API URL no configurada")
      return null
    }

    const response = await fetch(
      `${PRODUCTS_API_URL}?ruta=api/v1/producto&id=${id}`,
      {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
      }
    )
    
    if (!response.ok) {
      console.error("API fetch failed:", response.status)
      return null
    }
    
    const result = await response.json()
    
    if (result.success && result.data) {
      if (Array.isArray(result.data)) {
        return result.data[0] as Product
      }
      return result.data as Product
    }
    
    console.warn("Formato inesperado:", result)
  } catch (error) {
    console.error(`Error obteniendo producto ${id}:`, error)
  }
  
  return null
}

// ✅ Crear un nuevo producto
export async function createProduct(
  productData: CreateProduct
): Promise<ApiResponse<Product>> {
  try {
    if (!PRODUCTS_API_URL) {
      return {
        success: false,
        error: "URL de API no configurada",
      }
    }

    const response = await fetch(`${PRODUCTS_API_URL}?ruta=api/v1/product/create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productData),
    })

    const result = await response.json()

    if (response.ok && result.success) {
      return {
        success: true,
        data: result.data,
        message: "Producto creado exitosamente",
      }
    }

    return {
      success: false,
      error: result.message || "Error al crear el producto",
    }
  } catch (error) {
    console.error("Error en createProduct:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Error desconocido",
    }
  }
}

// ✅ Actualizar un producto existente
export async function updateProduct(
  productData: UpdateProduct
): Promise<ApiResponse<Product>> {
  try {
    if (!PRODUCTS_API_URL) {
      return {
        success: false,
        error: "URL de API no configurada",
      }
    }

    const response = await fetch(`${PRODUCTS_API_URL}?ruta=api/v1/product/update`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productData),
    })

    const result = await response.json()

    if (response.ok && result.success) {
      return {
        success: true,
        data: result.data,
        message: "Producto actualizado exitosamente",
      }
    }

    return {
      success: false,
      error: result.message || "Error al actualizar el producto",
    }
  } catch (error) {
    console.error("Error en updateProduct:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Error desconocido",
    }
  }
}

// ✅ Eliminar un producto
export async function deleteProduct(id: string): Promise<ApiResponse<null>> {
  try {
    if (!PRODUCTS_API_URL) {
      return {
        success: false,
        error: "URL de API no configurada",
      }
    }

    const response = await fetch(`${PRODUCTS_API_URL}?ruta=api/v1/product/delete`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    })

    const result = await response.json()

    if (response.ok && result.success) {
      return {
        success: true,
        data: null,
        message: "Producto eliminado exitosamente",
      }
    }

    return {
      success: false,
      error: result.message || "Error al eliminar el producto",
    }
  } catch (error) {
    console.error("Error en deleteProduct:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Error desconocido",
    }
  }
}