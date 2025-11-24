"use client"

import type { Product } from "@/lib/types"
import Link from "next/link"
import { useEffect, useState } from "react"
import { ListChecks } from "lucide-react"
import { AddToCartButton } from "./add-to-cart-button"

interface ProductInfoProps {
  product: Product
}

export function ProductInfo({ product }: ProductInfoProps) {
  const sizes = product.size?.split(",").map(s => s.trim()).filter(Boolean) || []
  const hasSizes = sizes.length > 0

  const [selectedSize, setSelectedSize] = useState<string | null>(hasSizes ? null : "N/A")
  const [sizeError, setSizeError] = useState(false)

  // Convertir los precios a números
  const priceStart = typeof product.price_start === 'string' ? parseFloat(product.price_start) : product.price_start;
  const priceEnd = typeof product.price_end === 'string' ? parseFloat(product.price_end) : product.price_end;

  const handleSelect = (size: string) => {
    setSelectedSize(size)
    setSizeError(false)
  }

  return (
    <div className="space-y-4 sm:space-y-6 relative">
      <div>
        <p className="text-xs sm:text-sm text-muted-foreground uppercase tracking-wide mb-1 sm:mb-2">
          {product.brand_product}
        </p>
        <h1 className="text-2xl sm:text-3xl mb-2 sm:mb-4 uppercase">{product.name_product}</h1>
        <p className="text-sm sm:text-base text-muted-foreground">{product.detail_product}</p>
      </div>

      {/* Precio */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <span className="text-2xl sm:text-3xl">S/ {isNaN(priceEnd) ? '0.00' : priceEnd.toFixed(2)}</span>
          {priceStart > priceEnd && (
            <span className="text-base sm:text-lg text-muted-foreground line-through">
              S/ {isNaN(priceStart) ? '0.00' : priceStart.toFixed(2)}
            </span>
          )}
        </div>
        <div>
          {priceStart > priceEnd && (
            <p className="text-xs text-gray-400 font-medium">
              Ahorra S/ {isNaN(priceStart - priceEnd) ? '0.00' : (priceStart - priceEnd).toFixed(2)}
            </p>
          )}
        </div>

        {/* Tallas - Solo mostrar si hay tallas disponibles */}
        {hasSizes && (
          <div className="mt-6 mb-6">
            <p className="text-xs sm:text-sm text-gray-400 font-medium mb-2">Tallas disponibles:</p>
            <div className="flex flex-wrap gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => handleSelect(size)}
                  className={`px-3 py-1.5 rounded-full border text-sm font-medium transition ${
                    selectedSize === size
                      ? "bg-black text-white border-black"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
            {sizeError && <p className="mt-2 text-xs text-red-600">Debes elegir una talla antes de agregar.</p>}
          </div>
        )}
      </div>

      {/* Botones */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full">
        <AddToCartButton
          product={product}
          selectedSize={selectedSize}
          onMissingSize={() => setSizeError(true)}
          className="flex-1"
        />
        <Link href="/carrito" className="flex-1">
          <button className="w-full bg-gray-50 border text-ms font-medium py-2 rounded-lg hover:bg-muted transition flex items-center justify-center gap-2">
            <ListChecks size={18} />
            Mostrar lista
          </button>
        </Link>
      </div>

      {/* Info adicional */}
      <div className="border-t border-border pt-4 sm:pt-6 space-y-2 sm:space-y-3 text-xs sm:text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Categoría:</span>
          <span className="font-medium">{product.category_product}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Para:</span>
          <span className="font-medium">{product.category_person}</span>
        </div>
      </div>
    </div>
  )
}