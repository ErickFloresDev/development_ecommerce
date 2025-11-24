"use client"

import { useState } from "react"
import type { Product } from "@/lib/types"

interface ProductGalleryProps {
  product: Product
}

export function ProductGallery({ product }: ProductGalleryProps) {
  const thumbnails = [product.img_1, product.img_2, product.img_3, product.img_4]
    .filter((img) => img && img.trim() !== "") // filtra las vacías

  const [mainImage, setMainImage] = useState(thumbnails[0] || "/placeholder.svg")

  return (
    <div className="space-y-4">
      {/* Imagen principal */}
      <div className="relative bg-muted rounded-lg overflow-hidden aspect-square border">
        <img
          src={mainImage}
          alt={product.name_product}
          className="w-full h-full object-cover"
          onError={(e) => (e.currentTarget.style.display = "none")} //si no carga, se oculta
        />

        {/* Badge de Oferta - solo se muestra si hay descuento */}
          {product.price_start && product.price_end && product.price_start > product.price_end && (
            <div className="absolute top-4 right-4 bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded">
              Oferta
            </div>
          )}
      </div>

      {/* Miniaturas */}
      <div className="grid grid-cols-4 gap-4">
        {thumbnails.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setMainImage(img)}
            className={`bg-muted rounded-lg overflow-hidden aspect-square border-2 transition ${
              mainImage === img ? "border-primary" : "border-transparent"
            }`}
          >
            <img
              src={img}
              alt={`Thumbnail ${idx + 1}`}
              className="w-full h-full object-cover"
              onError={(e) => (e.currentTarget.style.display = "none")} // oculta si no carga
            />
          </button>
        ))}
      </div>
    </div>
  )
}
