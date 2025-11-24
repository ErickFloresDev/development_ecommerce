"use client"

import { useEffect, useRef, useState } from "react"
import type { Product } from "@/lib/types"
import { OfferProduct } from "./offer-product"

export function OfferStrip({ products }: { products: Product[] }) {
  const items = products.filter(p => p.price_start > p.price_end)
  const [paused, setPaused] = useState(false)

  // Si no hay productos en oferta, no mostrar nada
  if (items.length === 0) {
    return null
  }

  // Calcular duración de animación basada en cantidad de productos
  const animationDuration = Math.max(30, items.length * 5)

  return (
    <section className="py-12 lg:py-8 px-2">
      <div className="max-w-7xl mx-auto mb-6 ml-6">
        <h2 className="text-xl md:text-2xl font-semibold text-gray-900">
          Ofertas Especiales
        </h2>
        <p className="text-sm text-gray-600 mt-1">
          {items.length} producto{items.length !== 1 ? 's' : ''} en oferta
        </p>
      </div>

      <div className="relative overflow-hidden bg-white py-6">
        {/* Gradientes laterales */}
        <div className="absolute left-0 top-0 z-10 h-full w-20 md:w-32 bg-linear-to-r from-gray-50 to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 z-10 h-full w-20 md:w-32 bg-linear-to-l from-gray-50 to-transparent pointer-events-none" />

        {/* Contenedor del carrusel */}
        <div 
          className="carousel-container whitespace-nowrap"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(false)} // Permitir que el carrusel siga funcionando en móviles
        >
          {/* Primera slide */}
          <div 
            className="inline-block"
            style={{
              animation: `slide ${animationDuration}s linear infinite`,
              animationPlayState: paused ? 'paused' : 'running'
            }}
          >
            {items.map((product) => (
              <div
                key={`first-${product.id_random}`}
                className="inline-block w-56 md:w-64 lg:w-76 mx-3 md:mx-4 whitespace-normal"
              >
                <OfferProduct product={product} />
              </div>
            ))}
          </div>

          {/* Segunda slide (duplicada para efecto infinito) */}
          <div 
            className="inline-block"
            aria-hidden="true"
            style={{
              animation: `slide ${animationDuration}s linear infinite`,
              animationPlayState: paused ? 'paused' : 'running'
            }}
          >
            {items.map((product) => (
              <div
                key={`second-${product.id_random}`}
                className="inline-block w-56 md:w-64 lg:w-76 mx-3 md:mx-4 whitespace-normal"
              >
                <OfferProduct product={product} />
              </div>
            ))}
          </div>
        </div>

        <style jsx>{`
          @keyframes slide {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(-100%);
            }
          }
        `}</style>
      </div>
    </section>
  )
}
