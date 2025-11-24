"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import type { Product } from "@/lib/types"

interface DraggableProductCardProps {
  product: Product
}

export function DraggableProductCard({ product }: DraggableProductCardProps) {
  const [isDragging, setIsDragging] = useState(false)

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    setIsDragging(true)
    e.dataTransfer.effectAllowed = "move"
  }

  const handleDragEnd = () => {
    setIsDragging(false)
  }

  // Verificación de tipo para los precios
  const priceStart = typeof product.price_start === 'string' ? parseFloat(product.price_start) : product.price_start;
  const priceEnd = typeof product.price_end === 'string' ? parseFloat(product.price_end) : product.price_end;

  return (
    <Link href={`/producto/${product.id_random}`}>
      <div
        draggable
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        className={`group cursor-pointer transition-opacity mb-2 ${
          isDragging ? "opacity-50" : "opacity-100"
        }`}
      >
        <div className="relative bg-muted overflow-hidden mb-2 sm:mb-4 aspect-square">
          <img
            src={product.img_1 || "/placeholder.svg"}
            alt={product.name_product}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
          
          {/* Badge de Oferta - solo se muestra si hay descuento */}
          {priceStart > priceEnd && (
            <div className="absolute top-2 right-2 bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded">
              Oferta
            </div>
          )}
        </div>
        <div className="space-y-1 sm:space-y-2">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">{product.brand_product}</p>
          <h3 className="font-medium text-sm line-clamp-1 uppercase">{product.name_product}</h3>
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm">S/ {priceEnd.toFixed(2)}</span>
            {priceStart > priceEnd && (
              <span className="text-xs text-muted-foreground line-through">S/ {priceStart.toFixed(2)}</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
