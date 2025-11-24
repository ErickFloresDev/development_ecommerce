"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ProductTable } from "@/components/crud-product/product-table"
import { ProductForm } from "@/components/crud-product/product-form"
import { Plus, RefreshCw } from "lucide-react"
import { toast } from "sonner"
import type { Product, CreateProduct, UpdateProduct } from "@/lib/types"
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "@/lib/products-service"

export default function CrudProductPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  // Cargar productos al montar el componente
  useEffect(() => {
    loadProducts()
  }, [])

  // Función para cargar productos
  const loadProducts = async () => {
    try {
      setIsLoading(true)
      const data = await getProducts()
      setProducts(data)
    } catch (error) {
      toast.error("Error al cargar productos")
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  // Abrir formulario para crear
  const handleCreate = () => {
    setSelectedProduct(null)
    setIsFormOpen(true)
  }

  // Abrir formulario para editar
  const handleEdit = (product: Product) => {
    setSelectedProduct(product)
    setIsFormOpen(true)
  }

  // Manejar envío del formulario
  const handleSubmit = async (data: CreateProduct | UpdateProduct) => {
    try {
      // Verificar si tiene 'id' para determinar si es actualización
      if ('id' in data) {
        // Actualizar producto existente
        const result = await updateProduct(data as UpdateProduct)
        if (result.success) {
          toast.success(result.message || "Producto actualizado")
          await loadProducts()
        } else {
          toast.error(result.error || "Error al actualizar producto")
        }
      } else {
        // Crear nuevo producto
        const result = await createProduct(data as CreateProduct)
        if (result.success) {
          toast.success(result.message || "Producto creado")
          await loadProducts()
        } else {
          toast.error(result.error || "Error al crear producto")
        }
      }
    } catch (error) {
      toast.error("Error inesperado")
      console.error(error)
    }
  }

  // Eliminar producto
  const handleDelete = async (id: string) => {
    try {
      const result = await deleteProduct(id)
      if (result.success) {
        toast.success(result.message || "Producto eliminado")
        await loadProducts()
      } else {
        toast.error(result.error || "Error al eliminar producto")
      }
    } catch (error) {
      toast.error("Error inesperado")
      console.error(error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start justify-between mb-6">
          <div className="mb-4 md:mb-0">
            <h1 className="text-lg font-semibold text-gray-900">
              Gestión de Productos
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Administra el inventario de productos de tu tienda
            </p>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <Button
              variant="outline"
              size="sm"
              onClick={loadProducts}
              disabled={isLoading}
              className="h-8 text-xs w-1/2 md:w-auto"
            >
              <RefreshCw className={`h-3 w-3 mr-1.5 ${isLoading ? "animate-spin" : ""}`} />
              Actualizar
            </Button>
            <Button
              size="sm"
              onClick={handleCreate}
              className="h-8 text-xs w-1/2 md:w-auto"
            >
              <Plus className="h-3 w-3 mr-1.5" />
              Nuevo Producto
            </Button>
          </div>
        </div>


        {/* Estadísticas rápidas */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg border">
            <p className="text-xs text-gray-500">Productos</p>
            <p className="text-xl font-semibold mt-1">{products.length}</p>
          </div>
          <div className="bg-white p-4 rounded-lg border">
            <p className="text-xs text-gray-500">Categorías</p>
            <p className="text-xl font-semibold mt-1">
              {new Set(products.map((p) => p.category_product)).size}
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg border">
            <p className="text-xs text-gray-500">Marcas</p>
            <p className="text-xl font-semibold mt-1">
              {new Set(products.map((p) => p.brand_product)).size}
            </p>
          </div>
        </div>

        {/* Tabla de productos */}
        <div className="bg-white rounded-lg border">
          {isLoading ? (
            <div className="flex items-center justify-center py-16">
              <RefreshCw className="h-6 w-6 animate-spin text-gray-400" />
            </div>
          ) : (
            <ProductTable
              products={products}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </div>
      </div>

      {/* Formulario Modal */}
      <ProductForm
        product={selectedProduct}
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSuccess={() => {
          setIsFormOpen(false)
          setSelectedProduct(null)
        }}
        onSubmit={handleSubmit}
      />
    </div>
  )
}