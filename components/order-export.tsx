"use client"

import type { CartItem } from "@/lib/types"
import { X, MessageCircle } from "lucide-react"
import { useEffect, useRef, useState } from "react"

interface OrderExportProps {
  cart: CartItem[]
  total: number
  onClose: () => void
  clearCart: () => void
}

interface ClientData {
  nombres: string
  apellidos: string
  telefono: string
  correo: string
  direccion: string
}

export function OrderExport({ cart, total, onClose, clearCart }: OrderExportProps) {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const orderRef = useRef<HTMLDivElement>(null)
  const [showClientForm, setShowClientForm] = useState(true)
  const [clientData, setClientData] = useState<ClientData>({
    nombres: "",
    apellidos: "",
    telefono: "",
    correo: "",
    direccion: ""
  })

  // Bloquear scroll del body al montar el componente
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [])

  const handleInputChange = (field: keyof ClientData, value: string) => {
    setClientData(prev => ({ ...prev, [field]: value }))
  }

  const handleClientFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validar que todos los campos estén llenos
    if (!clientData.nombres || !clientData.apellidos || !clientData.telefono || 
        !clientData.correo || !clientData.direccion) {
      alert("Por favor, completa todos los campos")
      return
    }

    // Cerrar formulario de cliente y mostrar resumen del pedido
    setShowClientForm(false)
  }
  
  const handleShareWhatsApp = () => {
    let text = "*Datos del Cliente*\n\n"
    
    // Agregar datos del cliente
    text += `Nombre: ${clientData.nombres} ${clientData.apellidos}\n`
    text += `Teléfono: ${clientData.telefono}\n`
    text += `Correo: ${clientData.correo}\n`
    text += `Dirección: ${clientData.direccion}\n\n\n`

    text += `*Mi Pedido*\n\n`

    cart.forEach((item) => {
      const priceEnd = Number(item.product.price_end) || 0
      const lineTotal = priceEnd * item.qty

      text += `• ${item.product.name_product.toUpperCase()} x${item.qty}\n`;
      text += `   Código: ${item.product.code_product}\n`
      // Condición para mostrar la talla solo si no es "N/A"
      if (item.selectedSize && item.selectedSize !== "N/A") {
        text += `   Talla: ${item.selectedSize}\n`;
      } else {
        text += ``; // O simplemente omitir esta línea
      }
      
      text += `   Subtotal: S/ ${lineTotal.toFixed(2)}\n\n`
    })

    text += `*Total: S/ ${total.toFixed(2)}*`

    const whatsappUrl = `https://wa.me/51980439371?text=${encodeURIComponent(text)}`
    window.open(whatsappUrl, "_blank")
  }

  // Modal de datos del cliente
  if (showClientForm) {
    return (
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto shadow-lg">
          {/* Header */}
          <div className="flex items-center justify-between py-3 px-6 border-b border-gray-200 sticky top-0 bg-white">
            <h2 className="text-sm font-medium text-gray-800">Datos del Cliente</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition">
              <X size={20} />
            </button>
          </div>

          {/* Formulario */}
          <form onSubmit={handleClientFormSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Nombres <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={clientData.nombres}
                onChange={(e) => handleInputChange("nombres", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                placeholder="Ingresa tus nombres"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Apellidos <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={clientData.apellidos}
                onChange={(e) => handleInputChange("apellidos", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                placeholder="Ingresa tus apellidos"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Teléfono <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                value={clientData.telefono}
                onChange={(e) => {
                  const value = e.target.value;
                  const numericValue = value.replace(/\D/g, '').slice(0, 9);
                  handleInputChange("telefono", numericValue);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                placeholder="999 999 999"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Correo Electrónico <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={clientData.correo}
                onChange={(e) => handleInputChange("correo", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                placeholder="ejemplo@correo.com"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Dirección de Entrega <span className="text-red-500">*</span>
              </label>

                <p className="block text-xs text-gray-400 mb-1 italic">
                  Ejemplo: calle, distrito, provicia, departameto...
                </p>
              <textarea
                value={clientData.direccion}
                onChange={(e) => handleInputChange("direccion", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-400 resize-none"
                placeholder=""
                rows={3}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gray-800 text-white py-2 rounded-lg hover:bg-gray-900 transition text-sm font-medium"
            >
              Continuar con el Pedido
            </button>
          </form>
        </div>
      </div>
    )
  }

  const ConfirmCloseModal = () => (
    showConfirmModal && (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-10">
        <div className="bg-white p-6 rounded-lg w-80 space-y-4 shadow-lg">
          <h3 className="text-sm font-medium text-gray-800">
            ¿Deseas eliminar todos los productos del carrito?
          </h3>

          <p className="text-xs text-gray-600">
            Puedes vaciar la lista o mantener tus productos.
          </p>

          <div className="flex justify-end gap-2">
            <button
              onClick={() => {setShowConfirmModal(false);
                onClose();
              }}
              className="px-3 py-1 text-xs rounded-lg border"
            >
              Mantener
            </button>

            <button
              onClick={() => {
                clearCart();
                localStorage.removeItem("sneaker-cart");
                if (typeof window !== "undefined") {
                  window.dispatchEvent(new Event("cart-updated"))
                }
                onClose();
              }}
              className="px-3 py-1 text-xs bg-red-600 text-white rounded-lg"
            >
              Eliminar todo
            </button>
          </div>
        </div>
      </div>
    )
  );

  // Modal de resumen del pedido
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto shadow-lg">
        {/* Header */}
        <div className="flex items-center justify-between py-3 px-6 border-b border-gray-200 sticky top-0 bg-white">
          <h2 className="text-sm font-medium text-gray-800">Finalizar Pedido</h2>
          <button onClick={() => setShowConfirmModal(true)} className="p-2 hover:bg-gray-100 rounded-lg transition">
            <X size={20} />
          </button>
        </div>

        {/* Contenido */}
        <div className="p-3 space-y-3 md:p-6 md:space-y-6">
          {/* Datos del Cliente */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-medium text-gray-800">Datos del Cliente</h3>
              <button
                onClick={() => setShowClientForm(true)}
                className="text-xs text-gray-600 hover:text-gray-800 "
              >
                Editar
              </button>
            </div>
            <div className="space-y-2 text-xs text-gray-600">
              <p><span className="font-medium text-gray-800">Nombre:</span> {clientData.nombres} {clientData.apellidos}</p>
              <p><span className="font-medium text-gray-800">Teléfono:</span> {clientData.telefono}</p>
              <p><span className="font-medium text-gray-800">Correo:</span> {clientData.correo}</p>
              <p><span className="font-medium text-gray-800">Dirección:</span> {clientData.direccion}</p>
            </div>
          </div>

          {/* Order Preview */}
          <div ref={orderRef} className="bg-white border border-gray-200 rounded-lg p-3 md:p-6 space-y-4">
            <h3 className="text-sm font-medium text-gray-800">Resumen del Pedido</h3>
            <div className="space-y-3 border-t border-gray-200 pt-4">
              {cart.map((item, index) => {
                // Convertir precios a número de forma segura
                const priceEnd = Number(item.product.price_end) || 0
                const priceStart = Number(item.product.price_start) || 0

                return (
                  <div
                    key={`${item.product.id_random}-${item.selectedSize || "sin-talla"}-${index}`}
                    className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-200 py-3"
                  >
                    <div className="flex items-start md:items-center w-full md:w-auto">
                      <div className=" w-16 h-16 bg-gray-200 rounded-md mr-3 mb-2 md:mb-0 flex items-center justify-center">
                      
                      {item.product.img_1 ? (
                        <img
                          src={item.product.img_1}
                          alt={item.product.name_product}
                          className="w-full h-full object-cover rounded-md"
                        />
                      ) : (
                        <span className="text-xs text-gray-500 font-medium">
                          {item.product.name_product.slice(0, 2).toUpperCase()}
                        </span>
                      )}
                    </div>

                      <div className="flex flex-col">
                        <span className="text-xs md:text-sm font-medium text-gray-800 line-clamp-1 uppercase">
                          {item.product.name_product}
                        </span>
                        
                        <span className="text-xs text-gray-500 mt-1">
                          Código: {item.product.code_product} - Cant: {item.qty}
                        </span>
                        <span className="text-xs text-gray-500 mt-1">
                          {item.selectedSize !== 'N/A' ? `Talla: ${item.selectedSize}` : ''}
                        </span>
                        <span className="text-xs md:text-sm text-gray-800 mt-1 font-medium">
                          S/ {(priceEnd * item.qty).toFixed(2)}

                          {priceStart > priceEnd && (
                            <span className="text-xs text-muted-foreground font-normal line-through ml-2">
                              S/ {priceStart.toFixed(2)}
                            </span>
                          )}

                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="flex justify-between text-sm font-semibold text-gray-800">
              <span>Total</span>
              <span>S/ {total.toFixed(2)}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <button
              onClick={handleShareWhatsApp}
              className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition text-xs md:text-sm"
            >
              <MessageCircle size={18} />
              Compartir por WhatsApp
            </button>
          </div>

          <div className="bg-gray-100 border rounded-lg p-2">
            <p className="text-xs text-gray-800 text-center">
              Por favor, toma una captura de pantalla de este resumen desde tu dispositivo. Se te solicitará para confirmar tu pedido.
            </p>
          </div>
          <ConfirmCloseModal />
        </div>
      </div>
    </div>
  )
}