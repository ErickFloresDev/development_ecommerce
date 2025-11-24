import Link from "next/link"
import type { Product } from "@/lib/types"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  // Convertir precios a número de forma segura
  const priceEnd = Number(product.price_end) || 0
  const priceStart = Number(product.price_start) || 0

  return (
    <Link href={`/producto/${product.id_random}`}>
      <div className="group cursor-pointer">
        <div className="relative bg-muted rounded-lg overflow-hidden mb-4 aspect-square">
          <img
            src={product.img_1 || "/placeholder.svg"}
            alt={product.name_product}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
          {/* Badge de Oferta - solo se muestra si hay descuento */}
          {priceStart > 0 && priceEnd > 0 && priceStart > priceEnd && (
            <div className="absolute top-2 right-2 bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded">
              Oferta
            </div>
          )}
        </div>
        <div className="space-y-2">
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