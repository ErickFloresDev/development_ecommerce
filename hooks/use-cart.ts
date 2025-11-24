"use client"

import { useState, useEffect } from "react"
import type { CartItem, Product } from "@/lib/types"
import {
  getCart,
  addToCart as addToCartStore,
  removeFromCart as removeFromCartStore,
  updateCartQty as updateCartQtyStore,
  clearCart as clearCartStore,
  saveCart,
} from "@/lib/cart-store"

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [isLoaded, setIsLoaded] = useState(false)


  useEffect(() => {
    const load = () => setCart(getCart())

    // carga inicial
    const loaded = getCart().map((it: any) =>
      typeof it.selectedSize === "string" ? it : { ...it, selectedSize: "" }
    )
    if (loaded.some((it: any) => typeof it.selectedSize !== "string")) saveCart(loaded)
    setCart(loaded)
    setIsLoaded(true)

    // escucha cambios del mismo tab
    const onUpdated = () => load()
    // escucha cambios de otros tabs
    const onStorage = (e: StorageEvent) => {
      if (e.key === "sneaker-cart") load()
    }

    if (typeof window !== "undefined") {
      window.addEventListener("cart-updated", onUpdated)
      window.addEventListener("storage", onStorage)
    }
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("cart-updated", onUpdated)
        window.removeEventListener("storage", onStorage)
      }
    }
  }, [])


  const addToCart = (product: Product, qty = 1, selectedSize: string) => {
    const updated = addToCartStore(product, qty, selectedSize)
    setCart(updated)
  }

  const removeFromCart = (productId: string, selectedSize: string) => {
    const updated = removeFromCartStore(productId, selectedSize)
    setCart(updated)
  }

  const updateQty = (productId: string, selectedSize: string, qty: number) => {
    const updated = updateCartQtyStore(productId, selectedSize, qty)
    setCart(updated)
  }

  const clearCart = () => {
    clearCartStore()
    setCart([])
  }

  const total = cart.reduce((sum, item) => sum + item.product.price_end * item.qty, 0)
  const subtotal = total

  return {
    cart,
    isLoaded,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    total,
    subtotal,
  }
}
