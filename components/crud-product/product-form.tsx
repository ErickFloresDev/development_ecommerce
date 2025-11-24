"use client"

import { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import type { Product, CreateProduct } from "@/lib/types"
import { Loader2 } from "lucide-react"
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface ProductFormProps {
  product?: Product | null
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  onSubmit: (data: CreateProduct | Product) => Promise<void>
}

export function ProductForm({
  product,
  isOpen,
  onClose,
  onSuccess,
  onSubmit,
}: ProductFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const isEditing = !!product

  const { register, handleSubmit, reset, setValue, watch,  formState: { errors } } = useForm<Product>({
    defaultValues: {
      code_product: "",
      name_product: "",
      brand_product: "",
      category_person: "",
      category_product: "",
      size: "",
      detail_product: "",
      price_start: 0.00,
      price_end: 0.00,
      img_1: "",
      img_2: "",
      img_3: "",
      img_4: "",
    },
  })

  const categoryPerson = watch("category_person")
  const categoryProduct = watch("category_product")

  // Actualizar el formulario cuando cambia el producto
  useEffect(() => {
    if (product) {
      reset({
        code_product: product.code_product || "",
        name_product: product.name_product || "",
        brand_product: product.brand_product || "",
        category_person: product.category_person || "",
        category_product: product.category_product || "",
        size: product.size || "",
        detail_product: product.detail_product || "",
        price_start: Number(product.price_start) || 0.00,
        price_end: Number(product.price_end) || 0.00,
        img_1: product.img_1 || "",
        img_2: product.img_2 || "",
        img_3: product.img_3 || "",
        img_4: product.img_4 || "",
      })
    } else {
      reset({
        code_product: "",
        name_product: "",
        brand_product: "",
        category_person: "",
        category_product: "",
        size: "",
        detail_product: "",
        price_start: 0.00,
        price_end: 0.00,
        img_1: "",
        img_2: "",
        img_3: "",
        img_4: "",
      })
    }
  }, [product, reset])

  const onSubmitForm = async (data: Product) => {
    try {
      setIsSubmitting(true)
      
      // Asegurar que los precios son números
      const formattedData = {
        ...data,
        price_start: Number(data.price_start),
        price_end: Number(data.price_end),
      }
      
      // Si estamos editando, agregar el ID y cambiar id_random por id
      if (isEditing && product) {
        const updateData = {
          id: product.id_random,
          ...formattedData,
        }
        await onSubmit(updateData as any)
      } else {
        await onSubmit(formattedData)
      }
      
      reset()
      onSuccess()
      onClose()
    } catch (error) {
      console.error("Error al enviar formulario:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    reset()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-sm">
            {isEditing ? "Editar Producto" : "Crear Nuevo Producto"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            {/* Código del Producto */}
            <div className="space-y-1">
              <Label htmlFor="code_product" className="text-xs text-gray-500">
                Código
              </Label>
              <Input
                id="code_product"
                {...register("code_product", { required: "Campo requerido" })}
                className="h-8 text-xs uppercase"
                placeholder="581-1457"
              />
              {errors.code_product && (
                <p className="text-xs text-red-500">{errors.code_product.message}</p>
              )}
            </div>

            {/* Nombre */}
            <div className="space-y-1">
              <Label htmlFor="name_product" className="text-xs text-gray-500">
                Nombre
              </Label>
              <Input
                id="name_product"
                {...register("name_product", { required: "Campo requerido" })}
                className="h-8 text-xs uppercase"
                placeholder="nombre del prducto"
              />
              {errors.name_product && (
                <p className="text-xs text-red-500">{errors.name_product.message}</p>
              )}
            </div>

            {/* Marca */}
            <div className="space-y-1">
              <Label htmlFor="brand_product" className="text-xs text-gray-500">
                Marca
              </Label>
              <Input
                id="brand_product"
                {...register("brand_product", { required: "Campo requerido" })}
                className="h-8 text-xs uppercase"
                placeholder="marca del producto"
              />
              {errors.brand_product && (
                <p className="text-xs text-red-500">{errors.brand_product.message}</p>
              )}
            </div>

            {/* Categoría Persona */}
            <div className="space-y-1">
              <Label htmlFor="category_person" className="text-xs text-gray-500">
                Categoría Persona
              </Label>
              <Select 
                value={categoryPerson}
                onValueChange={(value) => setValue("category_person", value, { shouldValidate: true })}
              >
                <SelectTrigger
                  className="h-8 text-xs border-gray-300 focus:border-gray-400 focus:ring-1 focus:ring-gray-400 w-full uppercase"
                >
                  <SelectValue placeholder="Seleccione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="MUJER">MUJER</SelectItem>
                  <SelectItem value="HOMBRE">HOMBRE</SelectItem>
                  <SelectItem value="UNISEX">UNISEX</SelectItem>
                  <SelectItem value="NIÑO">NIÑO</SelectItem>
                </SelectContent>
              </Select>
              {errors.category_person && (
                <p className="text-xs text-red-500">{errors.category_person.message}</p>
              )}
            </div>

            {/* Categoría Producto */}
            <div className="space-y-1">
              <Label htmlFor="category_product" className="text-xs text-gray-500">
                Categoría Producto
              </Label>
              <Select 
                value={categoryProduct}
                onValueChange={(value) => setValue("category_product", value, { shouldValidate: true })}
              >
                <SelectTrigger
                  className="h-8 text-xs border-gray-300 focus:border-gray-400 focus:ring-1 focus:ring-gray-400 w-full uppercase"
                >
                  <SelectValue placeholder="Seleccione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ZAPATILLAS">ZAPATILLAS</SelectItem>
                  <SelectItem value="ZAPATOS">ZAPATOS</SelectItem>
                  <SelectItem value="SANDALIAS">SANDALIAS</SelectItem>
                  <SelectItem value="ROPA">ROPA</SelectItem>
                </SelectContent>
              </Select>
              {errors.category_product && (
                <p className="text-xs text-red-500">{errors.category_product.message}</p>
              )}
            </div>

            {/* Tallas */}
            <div className="space-y-1">
              <Label htmlFor="size" className="text-xs text-gray-500">
                Tallas
              </Label>
              <Input
                id="size"
                {...register("size")}
                className="h-8 text-xs"
                placeholder="37, 38, 39, 40"
              />
            </div>

            {/* Precio Inicial */}
            <div className="space-y-1">
              <Label htmlFor="price_start" className="text-xs text-gray-500">
                Precio Inicial
              </Label>
              <Input
                id="price_start"
                type="number"
                step="0.01"
                {...register("price_start", {
                  required: "Campo requerido",
                  valueAsNumber: true,
                })}
                className="h-8 text-xs"
                placeholder="50"
              />
              {errors.price_start && (
                <p className="text-xs text-red-500">{errors.price_start.message}</p>
              )}
            </div>

            {/* Precio Final */}
            <div className="space-y-1">
              <Label htmlFor="price_end" className="text-xs text-gray-500">
                Precio Final
              </Label>
              <Input
                id="price_end"
                type="number"
                step="0.01"
                {...register("price_end", {
                  required: "Campo requerido",
                  valueAsNumber: true,
                })}
                className="h-8 text-xs"
                placeholder="50"
              />
              {errors.price_end && (
                <p className="text-xs text-red-500">{errors.price_end.message}</p>
              )}
            </div>
          </div>

          {/* Detalle del Producto */}
          <div className="space-y-1">
            <Label htmlFor="detail_product" className="text-xs text-gray-500">
              Detalles
            </Label>
            <Textarea
              id="detail_product"
              {...register("detail_product")}
              className="text-xs resize-none"
              rows={2}
              placeholder="Descripción del producto (opcional)"
            />
          </div>

          {/* Imágenes */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label htmlFor="img_1" className="text-xs text-gray-500">
                Imagen 1 (URL)
              </Label>
              <Input
                id="img_1"
                {...register("img_1")}
                className="h-8 text-xs"
                placeholder="https://imagen"
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="img_2" className="text-xs text-gray-500">
                Imagen 2 (URL)
              </Label>
              <Input
                id="img_2"
                {...register("img_2")}
                className="h-8 text-xs"
                placeholder="https://imagen"
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="img_3" className="text-xs text-gray-500">
                Imagen 3 (URL)
              </Label>
              <Input
                id="img_3"
                {...register("img_3")}
                className="h-8 text-xs"
                placeholder="https://imagen"
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="img_4" className="text-xs text-gray-500">
                Imagen 4 (URL)
              </Label>
              <Input
                id="img_4"
                {...register("img_4")}
                className="h-8 text-xs"
                placeholder="https://imagen"
              />
            </div>
          </div>

          {/* Botones */}
          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isSubmitting}
              className="h-8 text-xs"
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={isSubmitting} className="h-8 text-xs">
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-3 w-3 animate-spin" />
                  Guardando...
                </>
              ) : (
                <>{isEditing ? "Actualizar" : "Crear"} Producto</>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}