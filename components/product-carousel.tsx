"use client"

import { useState, useMemo, useEffect } from "react"
import type { Product } from "@/lib/types"
import { DraggableProductCard } from "./draggable-product-card"

interface ProductCarouselProps {
  products: Product[]
  filterChips?: { label: string; value: string }[]
  onFilterChange?: (value: string) => void
}

export function ProductCarousel({ products, filterChips, onFilterChange }: ProductCarouselProps) {
  // Categorías únicas de "category_product"
  const productCategories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category_product).filter(Boolean))),
    [products]
  )

  // Inicializar con la primera categoría de producto
  const [activeCategoryProduct, setActiveCategoryProduct] = useState<string | null>(
    productCategories.length > 0 ? productCategories[0] : null
  )

  // Productos filtrados por category_product
  const productsFilteredByProduct = useMemo(() => {
    if (!activeCategoryProduct) return products
    return products.filter((p) => p.category_product === activeCategoryProduct)
  }, [products, activeCategoryProduct])

  // Categorías de "person" disponibles según el filtro de producto activo
  const availablePersonCategories = useMemo(
    () => Array.from(new Set(productsFilteredByProduct.map((p) => p.category_person).filter(Boolean))),
    [productsFilteredByProduct]
  )

  // Inicializar con la primera categoría de person disponible
  const [activeCategoryPerson, setActiveCategoryPerson] = useState<string | null>(null)

  // Actualizar activeCategoryPerson cuando cambian las categorías disponibles
  useEffect(() => {
    if (availablePersonCategories.length > 0 && !activeCategoryPerson) {
      setActiveCategoryPerson(availablePersonCategories[0])
    }
  }, [availablePersonCategories, activeCategoryPerson])

  // Filtro final: primero por category_product, luego por category_person
  const filtered = useMemo(() => {
    let result = products

    if (activeCategoryProduct) {
      result = result.filter((p) => p.category_product === activeCategoryProduct)
    }

    if (activeCategoryPerson) {
      result = result.filter((p) => p.category_person === activeCategoryPerson)
    }

    return result
  }, [products, activeCategoryProduct, activeCategoryPerson])

  // Paginación responsive: desktop 10, tablet 8, móvil 6
  const [step, setStep] = useState(6)
  const [visible, setVisible] = useState(6)

  useEffect(() => {
    if (typeof window === "undefined") return
    const mMd = window.matchMedia("(min-width: 768px)")
    const mLg = window.matchMedia("(min-width: 1024px)")

    const apply = () => {
      const s = mLg.matches ? 10 : mMd.matches ? 8 : 6
      setStep(s)
      setVisible((v) => Math.max(s, Math.min(v, filtered.length)))
    }

    apply()
    mMd.addEventListener("change", apply)
    mLg.addEventListener("change", apply)
    return () => {
      mMd.removeEventListener("change", apply)
      mLg.removeEventListener("change", apply)
    }
  }, [filtered.length])

  // Al cambiar filtro, reinicia el visible al step actual
  useEffect(() => {
    setVisible(step)
  }, [activeCategoryProduct, activeCategoryPerson, step])

  const items = useMemo(() => filtered.slice(0, visible), [filtered, visible])
  const canMore = visible < filtered.length

  const handleCategoryProductFilter = (value: string) => {
    setActiveCategoryProduct(value)
    setActiveCategoryPerson(null) // Resetear el filtro de person al cambiar producto
    onFilterChange?.(value)
  }

  const handleCategoryPersonFilter = (value: string) => {
    setActiveCategoryPerson(value)
  }

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Filtros de category_product */}
        <div className="mb-8">
          <div className="flex justify-center items-center gap-3 flex-wrap">
            {productCategories.map((category, index) => (
              <div key={category} className="flex items-center gap-3">
                <button
                  onClick={() => handleCategoryProductFilter(category)}
                  className={`text-sm font-medium transition ${
                    activeCategoryProduct === category
                      ? "text-black underline underline-offset-4"
                      : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  {category}
                </button>
                {index < productCategories.length - 1 && (
                  <span className="text-gray-300">|</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Filtros de category_person */}
        {availablePersonCategories.length > 0 && (
          <div className="mb-8">
            <div className="flex justify-center items-center gap-3 flex-wrap">
              {availablePersonCategories.map((person, index) => (
                <div key={person} className="flex items-center gap-3">
                  <button
                    onClick={() => handleCategoryPersonFilter(person)}
                    className={`text-xs font-medium transition ${
                      activeCategoryPerson === person
                        ? "text-black underline underline-offset-4"
                        : "text-gray-400 hover:text-gray-600"
                    }`}
                  >
                    {person}
                  </button>
                  {index < availablePersonCategories.length - 1 && (
                    <span className="text-gray-300">|</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4">
          {items.map((product) => (
            <div key={product.id_random}>
              <DraggableProductCard product={product} />
            </div>
          ))}
        </div>

        {canMore && (
          <div className="mt-6 flex justify-center">
            <button
              onClick={() => setVisible((v) => Math.min(v + step, filtered.length))}
              className="bg-black text-white mt-4 hover:bg-white hover:text-black px-5 py-2 text-sm rounded-xl border transition"
            >
              Ver más
            </button>
          </div>
        )}
      </div>
    </section>
  )
}