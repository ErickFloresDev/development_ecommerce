"use client"

import { useCart } from "@/hooks/use-cart"
import { Trash2, Plus, Minus } from "lucide-react"
import Link from "next/link"
import { OrderExport } from "./order-export"
import { useState } from "react"

export function CartView() {
  const { cart, isLoaded, removeFromCart, updateQty, total, clearCart } = useCart()
  const [showExport, setShowExport] = useState(false)

  if (!isLoaded) {
    return <div className="text-center py-12">Cargando...</div>
  }

  if (cart.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-6">Tu carrito está vacío</p>
        <Link
          href="/categoria/general"
          className="inline-block text-sm bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium hover:opacity-90 transition"
        >
          Continuar Comprando
        </Link>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Cart Items */}
      <div className="lg:col-span-2 space-y-4">
        {cart.map((item) => {
          // Convertir precios a número de forma segura
          const priceEnd = Number(item.product.price_end) || 0
          const priceStart = Number(item.product.price_start) || 0

          return (
            <div key={`${item.product.id_random}-${item.selectedSize}`} className="flex gap-4 items-center border rounded-lg p-4">
              <div className="relative">
                <img
                  src={item.product.img_1 || "/placeholder.svg"}
                  alt={item.product.name_product}
                  className="w-18 md:w-24 h-18 md:h-24 object-cover rounded-lg bg-muted"
                />
                {/* Badge de Oferta - fuera de la imagen */}
                {priceStart > 0 && priceEnd > 0 && priceStart > priceEnd && (
                  <div className="absolute -top-1 -right-1 bg-red-600 text-white text-[9px] font-semibold px-1 py-0.5 rounded">
                    Oferta
                  </div>
                )}
              </div>
              
              <div className="flex-1 content-center">
                <h3 className=" text-sm md:text-base line-clamp-1 mb-1 uppercase">{item.product.name_product}</h3>
                <p className="text-xs text-muted-foreground mb-1">{item.product.brand_product}</p>
                {item.selectedSize !== 'N/A' && (
                  <p className="text-xs text-muted-foreground mb-2">Talla: {item.selectedSize}</p>
                )}
                <div className="flex flex-wrap items-center space-x-2">
                  <p className="text-sm line-clamp-1">S/ {priceEnd.toFixed(2)}</p>
                  {priceStart > priceEnd && (
                    <span className="text-xs text-muted-foreground line-through line-clamp-1">
                      S/ {priceStart.toFixed(2)}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-col items-end justify-between h-20">
                <button
                  onClick={() => removeFromCart(item.product.id_random, item.selectedSize)}
                  className="p-2 hover:bg-muted rounded-lg transition"
                >
                  <Trash2 size={18} className=" text-gray-400" />
                </button>
                <div className="flex items-center gap-2 border border-border rounded-lg">
                  <button onClick={() => updateQty(item.product.id_random, item.selectedSize, item.qty - 1)} className="p-1 hover:bg-muted">
                    <Minus size={16} />
                  </button>
                  <span className="px-3 py-1 text-sm font-medium">{item.qty}</span>
                  <button onClick={() => updateQty(item.product.id_random, item.selectedSize, item.qty + 1)} className="p-1 hover:bg-muted">
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Summary */}
      <div className="lg:col-span-1">
        <div className="border border-border rounded-lg p-6 space-y-4 sticky top-24">
          <h2 className="text-base">Resumen</h2>
          <div className="space-y-2 border-t border-border pt-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>S/ {total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Envío</span>
              <span>Gratis</span>
            </div>
          </div>
          <div className="border-t border-border pt-4 flex justify-between semi-bold text-base">
            <span>Total</span>
            <span>S/ {total.toFixed(2)}</span>
          </div>

          <button
            onClick={() => setShowExport(true)}
            className="w-full text-sm bg-primary text-primary-foreground py-2 rounded-lg font-medium hover:opacity-90 transition"
          >
            Finalizar Pedido
          </button>

          <Link
            href="/"
            className="block text-center text-sm text-muted-foreground hover:text-foreground transition py-2"
          >
            Continuar Comprando
          </Link>
        </div>
      </div>

      {/* Export Modal */}
      {showExport && <OrderExport cart={cart} total={total} onClose={() => setShowExport(false)} clearCart={clearCart} />}
    </div>
  )
}