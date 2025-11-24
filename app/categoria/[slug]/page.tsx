import { getProducts } from "@/lib/products-service"
import { CategoryListing } from "@/components/category-listing"
import { notFound } from "next/navigation"

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const products = await getProducts()

  // Obtener todas las categorías únicas dinámicamente
  const uniqueCategories = Array.from(
    new Set(products.map((p) => p.category_person))
  ).filter(Boolean)

  // Crear el mapa dinámicamente
  const categoryMap: Record<string, string> = {
    general: "general",
  }

  // Agregar categorías dinámicamente al mapa
  uniqueCategories.forEach((cat) => {
    const slugified = cat
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "") // Elimina acentos
      .replace(/\s+/g, "-") // Reemplaza espacios por guiones
    
    categoryMap[slugified] = cat
  })

  const category = categoryMap[slug]
  if (!category) {
    notFound()
  }

  // Filtrar según el slug
  const filtered =
    slug === "general"
      ? products.filter((p) => uniqueCategories.includes(p.category_person))
      : products.filter((p) => p.category_person === category)

  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-2xl mb-8 capitalize">
        {slug === "general" ? "General" : category}
      </h1>
      <CategoryListing products={filtered} />
    </main>
  )
}