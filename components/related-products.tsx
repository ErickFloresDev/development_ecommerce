"use client"

import type { Product } from "@/lib/types"
import { ProductCard } from "./product-card"

interface RelatedProductsProps {
  currentProduct: Product
  allProducts: Product[]
}

export function RelatedProducts({ currentProduct, allProducts }: RelatedProductsProps) {
  const relatedProducts = allProducts.filter(
    (p) => p.category_person === currentProduct.category_person && p.id_random !== currentProduct.id_random,
  )

  if (relatedProducts.length === 0) {
    return null
  }

  return (
    <section className="mt-16 pt-12 border-t">
      <h2 className="text-2xl mb-8">Más en {currentProduct.category_person}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4">
        {relatedProducts.map((product) => (
          <div key={product.id_random}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  )
}
