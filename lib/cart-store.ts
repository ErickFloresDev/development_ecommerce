import type { CartItem, Product } from "./types"

const CART_KEY = "sneaker-cart"

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(CART_KEY)
  return stored ? JSON.parse(stored) : []
}

export function saveCart(items: CartItem[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem(CART_KEY, JSON.stringify(items))
  try {
    window.dispatchEvent(new Event("cart-updated"))
  } catch {}
}

export function addToCart(product: Product, qty = 1, selectedSize: string): CartItem[] {
  const cart = getCart()
  const existing = cart.find((item) => item.product.id_random === product.id_random  && item.selectedSize === selectedSize)

  if (existing) {
    existing.qty += qty
  } else {
    cart.push({ product, qty, selectedSize })
  }

  saveCart(cart)
  return cart
}

export function removeFromCart(productId: string, selectedSize: string): CartItem[] {
  const cart = getCart().filter((item) => !(item.product.id_random === productId && item.selectedSize === selectedSize))
  saveCart(cart)
  return cart
}

export function updateCartQty(productId: string, selectedSize: string, qty: number): CartItem[] {
  const cart = getCart()
  const item = cart.find(
    (it) => it.product.id_random === productId && it.selectedSize === selectedSize
  )
  if (item) {
    if (qty <= 0) {
      return removeFromCart(productId, selectedSize)
    }
    item.qty = qty
  }
  saveCart(cart)
  return cart
}

export function clearCart(): void {
  if (typeof window === "undefined") return
  localStorage.removeItem(CART_KEY)
}
