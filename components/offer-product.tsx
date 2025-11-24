"use client"

import Link from "next/link"
import type { Product } from "@/lib/types"

export interface OfferProductProps { product: Product }

export function OfferProduct({ product }: OfferProductProps) {
  const {img_1, id_random } = product
  
  // Convertir los precios a números
  const priceEnd = Number(product.price_end) || 0
  const priceStart = Number(product.price_start) || 0
  
  // Verificar si hay descuento
  const hasDiscount = priceStart > priceEnd
  if (!hasDiscount) return null

  // Calcular el porcentaje de descuento
  const pct = Math.round((1 - priceEnd / priceStart) * 100)

  return (
    <div className="relative bg-[url('https://static.vecteezy.com/system/resources/previews/013/025/076/large_2x/transparent-plastic-bag-film-wrap-overlay-texture-on-black-background-photo.jpg')] bg-center bg-cover  p-2 md:p-4">
      <div className="bg-white p-2 md:p-4 flex flex-col">
        {/* Franja roja con % OFF */}
        <div className="bg-red-500 text-white px-3 py-2 inline-block w-full">
          <p className="text-[10px] leading-none opacity-90">HASTA</p>
          <p className="text-lg sm:text-1xl lg:text-2xl font-extrabold leading-none">{pct}% OFERTA</p>
        </div>

        <Link href={`/producto/${id_random}`} className="aspect-square w-full overflow-hidden bg-white">
          <img 
            src={img_1 || "/placeholder.svg"}
            alt="oferta"
            className="h-full w-full object-contain"
          />
        </Link>

        <Link
          href={`/producto/${id_random}`}
          className="bg-black text-center text-white text-xs sm:text-sm px-4 py-2 hover:opacity-90"
        >
          MOSTRAR
        </Link>
      </div>
    </div>
  )
}
