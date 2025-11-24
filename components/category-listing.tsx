"use client"

import { useState, useMemo, useEffect } from "react"
import type { Product } from "@/lib/types"
import { ProductCard } from "./product-card"
import { ChevronDown } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface CategoryListingProps {
  products: Product[]
}

export function CategoryListing({ products }: CategoryListingProps) {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [selectedPersons, setSelectedPersons] = useState<string[]>([])
  const [selectedCategoryProducts, setSelectedCategoryProducts] = useState<string[]>([])
  const [sortBy, setSortBy] = useState<"price-asc" | "price-desc" | "name">("name")
  const [showFilters, setShowFilters] = useState(false)

  const categoryProducts = Array.from(new Set(products.map((p) => p.category_product).filter(Boolean)))

  // Seleccionar la primera categoría de producto por defecto
  useEffect(() => {
    if (categoryProducts.length > 0 && selectedCategoryProducts.length === 0) {
      setSelectedCategoryProducts([categoryProducts[0]])
    }
  }, [categoryProducts])

  // Productos filtrados por category_product
  const productsFilteredByCategory = useMemo(() => {
    if (selectedCategoryProducts.length === 0) return products
    return products.filter((p) => selectedCategoryProducts.includes(p.category_product))
  }, [products, selectedCategoryProducts])

  // Marcas y personas disponibles según las categorías de producto seleccionadas
  const availableBrands = useMemo(
    () => Array.from(new Set(productsFilteredByCategory.map((p) => p.brand_product))),
    [productsFilteredByCategory]
  )

  const availablePersons = useMemo(
    () => Array.from(new Set(productsFilteredByCategory.map((p) => p.category_person))),
    [productsFilteredByCategory]
  )

  // Limpiar selecciones de marca y persona cuando cambien las categorías disponibles
  useEffect(() => {
    setSelectedBrands((prev) => prev.filter((brand) => availableBrands.includes(brand)))
    setSelectedPersons((prev) => prev.filter((person) => availablePersons.includes(person)))
  }, [availableBrands, availablePersons])

  const filtered = useMemo(() => {
    let result = productsFilteredByCategory

    if (selectedBrands.length > 0) {
      result = result.filter((p) => selectedBrands.includes(p.brand_product))
    }

    if (selectedPersons.length > 0) {
      result = result.filter((p) => selectedPersons.includes(p.category_person))
    }

    // Sort con conversión a número
    if (sortBy === "price-asc") {
      result = [...result].sort((a, b) => {
        const priceA = Number(a.price_end) || 0
        const priceB = Number(b.price_end) || 0
        return priceA - priceB
      })
    } else if (sortBy === "price-desc") {
      result = [...result].sort((a, b) => {
        const priceA = Number(a.price_end) || 0
        const priceB = Number(b.price_end) || 0
        return priceB - priceA
      })
    } else {
      result = [...result].sort((a, b) => a.name_product.localeCompare(b.name_product))
    }

    return result
  }, [productsFilteredByCategory, selectedBrands, selectedPersons, sortBy])

  const toggleCategoryProduct = (category: string) => {
    setSelectedCategoryProducts((prev) => 
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    )
  }

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) => (prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]))
  }

  const togglePerson = (person: string) => {
    setSelectedPersons((prev) => (prev.includes(person) ? prev.filter((p) => p !== person) : [...prev, person]))
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 ">
      {/* Filters */}
      <div className="md:col-span-1">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="md:hidden w-full flex items-center justify-between bg-white border p-3 rounded-lg mb-6"
        >
          <span className="font-medium text-sm">Buscar por Filtros</span>
          <ChevronDown size={20} className={showFilters ? "rotate-180" : ""} />
        </button>

        <div className={`space-y-6 ${showFilters ? "block" : "hidden md:block"}`}>
          {/* Sort */}
          <Select value={sortBy} onValueChange={(value) => setSortBy(value as typeof sortBy)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Ordenar" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name">Precios</SelectItem>
              <SelectItem value="price-asc">Precio: Menor a Mayor</SelectItem>
              <SelectItem value="price-desc">Precio: Mayor a Menor</SelectItem>
            </SelectContent>
          </Select>

          {/* Category Product */}
          <div>
            <h3 className="font-semibold mb-3 text-sm">Categoría</h3>
            <div className="space-y-4 md:space-y-2">
              {categoryProducts.map((category) => (
                <label key={category} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedCategoryProducts.includes(category)}
                    onChange={() => toggleCategoryProduct(category)}
                    className="w-4 h-4 rounded border-border"
                  />
                  <span className="text-sm">{category}</span>
                </label>
              ))}
            </div>
          </div>
          
          {/* Brands - Dinámico según category_product */}
          {availableBrands.length > 0 && (
            <div>
              <h3 className="font-semibold mb-3 text-sm">Marca</h3>
              <div className="space-y-4 md:space-y-2">
                {availableBrands.map((brand) => (
                  <label key={brand} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                      className="w-4 h-4 rounded border-border"
                    />
                    <span className="text-sm">{brand}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Category Person - Dinámico según category_product */}
          {availablePersons.length > 0 && (
            <div>
              <h3 className="font-semibold mb-3 text-sm">Para</h3>
              <div className="space-y-4 md:space-y-2">
                {availablePersons.map((person) => (
                  <label key={person} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedPersons.includes(person)}
                      onChange={() => togglePerson(person)}
                      className="w-4 h-4 rounded border-border"
                    />
                    <span className="text-sm">{person}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Products Grid */}
      <div className="md:col-span-3">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id_random} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No hay productos que coincidan con los filtros.</p>
          </div>
        )}
      </div>
    </div>
  )
}