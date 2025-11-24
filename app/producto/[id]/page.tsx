import { getProductById, getProducts } from "@/lib/products-service"
import { ProductGallery } from "@/components/product-gallery"
import { ProductInfo } from "@/components/product-info"
import { RelatedProducts } from "@/components/related-products"
import { notFound } from "next/navigation"

export default async function ProductPage({
  params,
}: {
  params: { id: string }
}) {
  const { id } = await params // ✅ ya no es Promise

  // ✅ obtener producto por id desde API
  const product = await getProductById(id)

  // Fallback: si no se encontró, usa notFound()
  if (!product) {
    notFound()
  }

  // ✅ Obtener también todos los productos (para mostrar relacionados)
  const products = await getProducts()

  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <ProductGallery product={product} />
        <ProductInfo product={product} />
      </div>
      <RelatedProducts currentProduct={product} allProducts={products} />
    </main>
  )
}
