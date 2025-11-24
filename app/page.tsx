import { getProducts } from "@/lib/products-service"
import { BannerCarousel } from "@/components/banner-carousel"
import { ProductCarousel } from "@/components/product-carousel"
import { OfferStrip } from "@/components/offer-strip"
import Link from "next/link"

export default async function Home() {
  const products = await getProducts()

  // Obtener valores únicos de category_person dinámicamente
  const uniqueCategories = Array.from(
    new Set(products.map((p) => p.category_person))
  ).filter(Boolean) // Filtra valores vacíos o null

  // Convertir a formato de chips
  const categoryPersonChips = uniqueCategories.map((category) => ({
    label: category,
    value: category,
  }))

  return (
    <main>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 pt-4 sm:pt-8 pb-3">
        <BannerCarousel />
      </div>

      <div className=" mx-auto">
        <OfferStrip products={products} />
      </div>

      <section
        className="relative my-6 sm:my-12"
        style={{
          // URL de fondo
          backgroundImage:
            "url('https://static.vecteezy.com/system/resources/previews/013/025/076/large_2x/transparent-plastic-bag-film-wrap-overlay-texture-on-black-background-photo.jpg')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative max-w-7xl mx-auto px-3 sm:px-4 py-10 sm:py-16 text-center text-white">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3">
            	Descubre la nueva colección
          </h2>
          <p className="text-sm sm:text-lg mb-6 opacity-90">
            Explora los modelos más recientes con tecnología actualizada y diseños modernos.
          </p>

          <Link
            href="/categoria/general"
            className="inline-block bg-white text-black px-5 sm:px-8 py-2.5 sm:py-3 my-4 font-semibold text-sm sm:text-base hover:opacity-90 transition"
          >
            Explorar novedades
          </Link>

          <div className="mt-4 flex items-center justify-center flex-wrap gap-2 text-xs sm:text-sm opacity-90">
            <span className="border border-white/30 rounded-full px-3 py-1">Edición limitada</span>
            <span className="border border-white/30 rounded-full px-3 py-1">Garantía de calidad</span>
            <span className="border border-white/30 rounded-full px-3 py-1">Amplia gama de tallas</span>
          </div>
        </div>
      </section>


      <ProductCarousel products={products} filterChips={categoryPersonChips} />
      
    </main>
  )
}
