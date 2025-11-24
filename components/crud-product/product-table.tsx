"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Edit, Trash2, X, Search } from "lucide-react"
import type { Product } from "@/lib/types"
import Image from "next/image"

interface ProductTableProps {
  products: Product[]
  onEdit: (product: Product) => void
  onDelete: (id_random: string) => void
}

export function ProductTable({ products, onEdit, onDelete }: ProductTableProps) {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [productToDelete, setProductToDelete] = useState<string | null>(null)
  
  // Estados para los filtros
  const [searchName, setSearchName] = useState("")
  const [selectedBrand, setSelectedBrand] = useState<string>("all")
  const [selectedPerson, setSelectedPerson] = useState<string>("all")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [minPrice, setMinPrice] = useState("")
  const [maxPrice, setMaxPrice] = useState("")

  // Obtener marcas, categorías y persona únicas
  const brands = useMemo(() => {
    const uniqueBrands = Array.from(new Set(products.map(p => p.brand_product)))
      .filter(brand => brand && brand.trim() !== "") 
    return uniqueBrands.sort()
  }, [products])

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(new Set(products.map(p => p.category_product)))
    .filter(category => category && category.trim() !== "")
    return uniqueCategories.sort()
  }, [products])

  const persons = useMemo(() => {
    const uniquePersons = Array.from(new Set(products.map(p => p.category_person)))
    .filter(person => person && person.trim() !== "")
    return uniquePersons.sort()
  }, [products])

  // Filtrar productos
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Filtro por nombre
      const matchesName = product.name_product
        .toLowerCase()
        .includes(searchName.toLowerCase())

      // Filtro por marca
      const matchesBrand = selectedBrand === "all" || product.brand_product === selectedBrand

      // Filtro por person
      const matchesPerson = selectedPerson === "all" || product.category_person === selectedPerson
      
      // Filtro por categoría
      const matchesCategory = selectedCategory === "all" || product.category_product === selectedCategory

      // Filtro por precio mínimo
      const matchesMinPrice = minPrice === "" || product.price_end >= parseFloat(minPrice)

      // Filtro por precio máximo
      const matchesMaxPrice = maxPrice === "" || product.price_end <= parseFloat(maxPrice)

      return matchesName && matchesBrand && matchesPerson && matchesCategory && matchesMinPrice && matchesMaxPrice
    })
  }, [products, searchName, selectedBrand, selectedPerson, selectedCategory, minPrice, maxPrice])

  // Limpiar todos los filtros
  const clearFilters = () => {
    setSearchName("")
    setSelectedBrand("all")
    setSelectedPerson("all")
    setSelectedCategory("all")
    setMinPrice("")
    setMaxPrice("")
  }

  const handleDeleteClick = (id_random: string) => {
    setProductToDelete(id_random)
    setDeleteDialogOpen(true)
  }

  const handleImageClick = (imageSrc: string) => {
    setSelectedImage(imageSrc)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setSelectedImage(null)
  }

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.currentTarget === e.target) {
      closeModal()
    }
  }

  const handleConfirmDelete = () => {
    if (productToDelete) {
      onDelete(productToDelete)
      setDeleteDialogOpen(false)
      setProductToDelete(null)
    }
  }

  return (
    <>
      {/* Sección de filtros */}
      <div className="mb-6 space-y-4">
        {/* Card contenedor de filtros */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 md:gap-3">
            {/* Búsqueda por nombre */}
            <div className="relative lg:col-span-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Buscar producto por nombre..."
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                className="pl-9 h-9 text-xs bg-white border-gray-300 focus:border-gray-400 focus:ring-1 focus:ring-gray-400"
              />
            </div>

            {/* Filtro por marca */}
            <Select value={selectedBrand} onValueChange={setSelectedBrand}>
              <SelectTrigger className="h-9 text-xs bg-white border-gray-300 focus:border-gray-400 focus:ring-1 focus:ring-gray-400 w-full">
                <SelectValue placeholder="Marca" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all" className="text-xs">
                  Todas las marcas
                </SelectItem>
                {brands.map((brand) => (
                  <SelectItem key={brand} value={brand} className="text-xs">
                    {brand}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Filtro por persona */}
            <Select value={selectedPerson} onValueChange={setSelectedPerson}>
              <SelectTrigger className="h-9 text-xs bg-white border-gray-300 focus:border-gray-400 focus:ring-1 focus:ring-gray-400 w-full">
                <SelectValue placeholder="Persona" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all" className="text-xs">
                  Todas los generos
                </SelectItem>
                {persons.map((person) => (
                  <SelectItem key={person} value={person} className="text-xs">
                    {person}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Filtro por categoría */}
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="h-9 text-xs bg-white border-gray-300 focus:border-gray-400 focus:ring-1 focus:ring-gray-400 w-full">
                <SelectValue placeholder="Categoría" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all" className="text-xs">
                  Todas las categorías
                </SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category} className="text-xs">
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Rango de precios */}
            <div className="flex items-center gap-2 lg:col-span-1">
              <Input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="h-9 text-xs bg-white border-gray-300 focus:border-gray-400 focus:ring-1 focus:ring-gray-400"
                min="0"
                step="0.01"
              />
              <span className="text-gray-400 text-xs">-</span>
              <Input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="h-9 text-xs bg-white border-gray-300 focus:border-gray-400 focus:ring-1 focus:ring-gray-400"
                min="0"
                step="0.01"
              />
            </div>
          </div>
        </div>

        {/* Barra de información y acciones */}
        <div className="flex flex-col sm:flex-row items-center  sm:items-center justify-between gap-3 px-6">
          <div className="flex items-center gap-2">
            <p className="text-xs text-gray-600 font-medium">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'producto' : 'productos'}
            </p>
            <div className="h-4 w-px bg-gray-300"></div>
            <p className="text-xs text-gray-500">
              de {products.length} total{products.length !== 1 ? 'es' : ''}
            </p>
          </div>

          {(searchName || selectedBrand !== "all" || selectedPerson !== "all" || selectedCategory !== "all" || minPrice || maxPrice) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="h-8 text-xs text-white bg-black"
            >
              <X className="h-3 w-3 mr-1" />
              Limpiar filtros
            </Button>
          )}
        </div>
      </div>

      {/* Tabla de productos */}
      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-gray-500">
          <p className="text-sm">No se encontraron productos</p>
          <p className="text-xs mt-1">Intenta ajustar los filtros de búsqueda</p>
        </div>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="sticky left-0 bg-gray-50 z-10 w-16 text-xs text-gray-600">Imagen</TableHead>
                <TableHead className="text-xs text-gray-600 px-6 md:px-2">Código</TableHead>
                <TableHead className="text-xs text-gray-600 px-6 md:px-2">Nombre</TableHead>
                <TableHead className="text-xs text-gray-600 px-6 md:px-2">Marca</TableHead>
                <TableHead className="text-xs text-gray-600 px-6 md:px-2">Categoría</TableHead>
                <TableHead className="text-xs text-gray-600 px-6 md:px-2">Medidas</TableHead>
                <TableHead className="text-xs text-gray-600 px-6 md:px-2">Precio</TableHead>
                <TableHead className="text-xs text-gray-600 text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => (
                <TableRow key={product.id_random} className="hover:bg-gray-50">
                  <TableCell className="sticky left-0 bg-white z-10">
                    <div className="relative w-10 h-10 rounded overflow-hidden bg-gray-100">
                      <Image
                        src={product.img_1 || "/placeholder.svg"}
                        alt={product.name_product}
                        fill
                        className="object-cover cursor-pointer"
                        sizes="40px"
                        onClick={() => handleImageClick(product.img_1 || "/placeholder.svg")}
                      />
                    </div>
                  </TableCell>
                  <TableCell className="text-xs text-gray-600 px-6 md:px-2">
                    {product.code_product}
                  </TableCell>
                  <TableCell className="text-xs font-medium">
                    {product.name_product}
                  </TableCell>
                  <TableCell className="text-xs text-gray-600 px-6 md:px-2">
                    {product.brand_product}
                  </TableCell>
                  <TableCell className="text-xs text-gray-600 px-6 md:px-2">
                    <div>
                      <p>{product.category_product}</p>
                      <p className="text-[10px] text-gray-400">{product.category_person}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs text-gray-600 px-6 md:px-2">
                    {product.size ? product.size : "sin medidas"}
                  </TableCell>
                  <TableCell className="text-xs text-gray-600 px-6 md:px-2">
                    <div>
                      <p className="font-medium">S/ {Number(product.price_end).toFixed(2)}</p>
                      {product.price_start !== product.price_end && (
                        <p className="text-[10px] text-gray-400 line-through">
                          S/ {Number(product.price_start).toFixed(2)}
                        </p>
                      )}
                    </div>
                  </TableCell>

                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEdit(product)}
                        className="h-7 w-7 p-0"
                      >
                        <Edit className="h-3 w-3 text-gray-600" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteClick(product.id_random)}
                        className="h-7 w-7 p-0"
                      >
                        <Trash2 className="h-3 w-3 text-red-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Modal para imagen ampliada */}
      {modalOpen && (
        <div className="z-50 fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm" onClick={handleOverlayClick}>
          <div className="bg-white p-10 rounded-md relative">
            <button onClick={closeModal} className="absolute top-3 right-3 text-gray-600">
              <X/>
            </button>
            {selectedImage && (
              <Image
                src={selectedImage}
                alt="Imagen ampliada"
                width={500}
                height={500}
                className="object-contain w-68 h-68 md:w-82 md:h-82"
              />
            )}
          </div>
        </div>
      )}

      {/* Dialog de confirmación de eliminación */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-sm">¿Estás seguro?</AlertDialogTitle>
            <AlertDialogDescription className="text-xs">
              Esta acción no se puede deshacer. El producto será eliminado permanentemente.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="h-8 text-xs">Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="h-8 text-xs bg-red-600 hover:bg-red-700"
            >
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}