import { CartView } from "@/components/cart-view"

export default function CartPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-xl mb-8">Carrito de compra</h1>
      <CartView />
    </main>
  )
}
