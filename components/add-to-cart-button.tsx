"use client"

import type { Product } from "@/lib/types"
import { useCart } from "@/hooks/use-cart"
import { ShoppingCart, Loader2, Check } from "lucide-react"
import { useState } from "react"

interface AddToCartButtonProps {
  product: Product
  selectedSize: string | null
  className?: string
  onMissingSize?: () => void
  onAdded?: () => void
}

export function AddToCartButton({
  product, 
  selectedSize, 
  className = "", 
  onMissingSize, 
  onAdded
}: AddToCartButtonProps) {
  const { addToCart } = useCart()
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle")

  const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    
    if (!selectedSize) { 
      onMissingSize?.()
      return 
    }

    // Estado de carga
    setStatus("loading")
    
    // Simular proceso asíncrono (puedes ajustar el tiempo)
    await new Promise(resolve => setTimeout(resolve, 500))
    
    addToCart(product, 1, selectedSize)
    
    // Estado de éxito
    setStatus("success")
    onAdded?.()
    
    // Volver al estado inicial después de 2 segundos
    setTimeout(() => {
      setStatus("idle")
    }, 2000)
  }

  return (
    <button
      onClick={handleClick}
      disabled={status === "loading" || status === "success"}
      title="Agregar al carrito"
      className={`w-full bg-primary text-ms text-primary-foreground py-2 rounded-lg hover:opacity-90 transition flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed ${className}`}
    >
      {status === "idle" && (
        <>
          <ShoppingCart size={18} />
          Agregar
        </>
      )}
      
      {status === "loading" && (
        <>
          <Loader2 size={18} className="animate-spin" />
          Agregando...
        </>
      )}
      
      {status === "success" && (
        <>
          <Check size={18} className="animate-in zoom-in duration-200" />
          ¡Agregado!
        </>
      )}
    </button>
  )
}