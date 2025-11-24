"use client"

import { Facebook, Send, Phone, Clock, BookOpenText, Handshake, Cookie, Contact, Calendar } from "lucide-react"
import { useState } from "react"

export function Footer() {
  const [contactForm, setContactForm] = useState({ name: "", phone: "", message: "" })
  const [claimForm, setClaimForm] = useState({ name: "", email: "", phone: "", message: "" })
  const [showClaimModal, setShowClaimModal] = useState(false)

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const text = `*Consulta desde Web*\n\nNombre: ${contactForm.name}\nTeléfono: ${contactForm.phone}\nMensaje: ${contactForm.message}`
    const whatsappUrl = `https://wa.me/51980439371?text=${encodeURIComponent(text)}`
    window.open(whatsappUrl, "_blank")
    setContactForm({ name: "", phone: "", message: "" })
  }

  const handleClaimSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const text = `*LIBRO DE RECLAMACIONES*\n\nNombre: ${claimForm.name}\nEmail: ${claimForm.email}\nTeléfono: ${claimForm.phone}\nReclamo: ${claimForm.message}`
    const whatsappUrl = `https://wa.me/51980439371?text=${encodeURIComponent(text)}`
    window.open(whatsappUrl, "_blank")
    setClaimForm({ name: "", email: "", phone: "", message: "" })
    setShowClaimModal(false)
  }

  return (
    <>
      <footer className="bg-white border-t border-gray-800 mt-8 sm:mt-16">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-6 sm:py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
            {/* Columna 1: Redes Sociales + Horarios */}
            <div>
              <h3 className="text-black font-bold mb-3 sm:mb-4 text-sm sm:text-base">SNEAKER</h3>
              <p className="text-sm text-black mb-6">
                Zapatillas de calidad para todos.
              </p>

              {/* Horarios de Atención */}
              <div>
                <div className="flex items-start gap-2 text-sm text-black mb-0">
                  <div>
                    <p className="text-black font-semibold mb-2">Horario de Atención</p>
                    <div className="flex mb-2">
                      <Calendar size={18} className="mr-2"/>
                      <p>Lunes - Sábado</p>
                    </div>
                    
                    <div className="flex mb-6">
                      <Clock  size={18} className="mr-2"/>
                      <p>9:00 AM - 8:00 PM</p>
                    </div>
                    <div className="flex mb-2">
                      <Calendar size={18} className="mr-2"/>
                      <p>Domingo</p>
                    </div>
                    
                    <div className="flex">
                      <Clock  size={18} className="mr-2"/>
                      <p>10:00 AM - 6:00 PM</p>
                    </div>
                    
                  </div>
                </div>
              </div>
              
            </div>

            <div>

              {/* Redes Sociales */}
              <div className="mb-6">
                <h4 className="text-black font-semibold text-sm mb-2">Síguenos</h4>
                <div className="flex gap-3">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 bg-white border border-black rounded-full flex items-center justify-center transition"
                    aria-label="Facebook"
                  >
                    <Facebook size={16} className="text-black" />
                  </a>
                  <a
                    href="https://tiktok.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 bg-white border border-black  rounded-full flex items-center justify-center transition"
                    aria-label="TikTok"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-brand-tiktok"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M21 7.917v4.034a9.948 9.948 0 0 1 -5 -1.951v4.5a6.5 6.5 0 1 1 -8 -6.326v4.326a2.5 2.5 0 1 0 4 2v-11.5h4.083a6.005 6.005 0 0 0 4.917 4.917z" /></svg>
                  </a>
                  <a
                    href="https://wa.me/51980439371"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 bg-white border border-black rounded-full flex items-center justify-center transition"
                    aria-label="WhatsApp"
                  >
                    <Phone size={16} className="text-black" />
                  </a>
                </div>
              </div>

              <h4 className="text-black font-semibold mb-3 text-sm">Enlaces</h4>
              <ul className="space-y-2 text-sm text-black">
                <li>
                  <button
                    className="hover:text-black transition text-left flex"
                  >
                    <Cookie   size={18} className="mr-2"/>
                    Cookies
                  </button>
                </li>
                <li>
                  <button
                    className="hover:text-black transition text-left flex"
                  >
                    <Handshake  size={18} className="mr-2"/>
                    Terminos y Condiciones
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setShowClaimModal(true)}
                    className="hover:text-black transition text-left flex"
                  >
                    <BookOpenText size={18} className="mr-2"/>
                    Libro de Reclamaciones
                  </button>
                </li>
              </ul>
            </div>

            {/* Columna 3: Formulario de Contacto */}
            <div>
              <h4 className="text-black font-semibold mb-3 sm:mb-4 text-sm flex">
               <Contact size={18} className="mr-2"/>
                Contáctanos
              </h4>
              <form onSubmit={handleContactSubmit} className="space-y-2">
                <input
                  type="text"
                  placeholder="Tu nombre"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  required
                  className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-black rounded-lg text-sm bg-wite text-black placeholder-black focus:outline-none focus:border-gray-600"
                />
                <input
                  type="tel"
                  placeholder="Tu teléfono"
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  required
                  className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-black rounded-lg text-sm bg-wite text-black placeholder-black focus:outline-none focus:border-gray-600"
                />
                <textarea
                  placeholder="Tu mensaje"
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  required
                  rows={3}
                  className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-black rounded-lg text-sm bg-wite text-black placeholder-black resize-none focus:outline-none focus:border-gray-600"
                />
                <button
                  type="submit"
                  className="w-full bg-black text-white py-1.5 sm:py-2 rounded-lg text-sm font-medium transition flex items-center justify-center gap-2"
                >
                  <Send size={14} />
                  Enviar por WhatsApp
                </button>
              </form>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-800 pt-4 sm:pt-6 text-center text-sm text-black">
            <p>&copy; 2025 SNEAKER. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Modal de Reclamos */}
      {showClaimModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto border ">
            {/* Header */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 sticky top-0 bg-white">
              <h2 className="text-sm sm:text-base font-semibold text-black">
                Libro de Reclamaciones
              </h2>
              <button
                onClick={() => setShowClaimModal(false)}
                className="text-black hover:text-black transition"
                aria-label="Cerrar modal"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Formulario */}
            <form onSubmit={handleClaimSubmit} className="p-4 sm:p-6 space-y-3 sm:space-y-4">

              <div>
                <label className="block text-sm text-black mb-1 font-medium">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  value={claimForm.name}
                  onChange={(e) => setClaimForm({ ...claimForm, name: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-gray-700 rounded-lg text-sm bg-white text-black placeholder-gray-500 focus:outline-none focus:border-gray-600"
                />
              </div>

              <div>
                <label className="block text-sm text-black mb-1 font-medium">
                  Email *
                </label>
                <input
                  type="email"
                  value={claimForm.email}
                  onChange={(e) => setClaimForm({ ...claimForm, email: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-gray-700 rounded-lg text-sm bg-white text-black placeholder-gray-500 focus:outline-none focus:border-gray-600"
                />
              </div>

              <div>
                <label className="block text-sm text-black mb-1 font-medium">
                  Teléfono *
                </label>
                <input
                  type="tel"
                  value={claimForm.phone}
                  onChange={(e) => setClaimForm({ ...claimForm, phone: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-gray-700 rounded-lg text-sm bg-white text-black placeholder-gray-500 focus:outline-none focus:border-gray-600"
                />
              </div>

              <div>
                <label className="block text-sm text-black mb-1 font-medium">
                  Detalle del Reclamo *
                </label>
                <textarea
                  value={claimForm.message}
                  onChange={(e) => setClaimForm({ ...claimForm, message: e.target.value })}
                  required
                  rows={4}
                  placeholder="Describe tu reclamo con el mayor detalle posible..."
                  className="w-full px-3 py-2 border border-gray-700 rounded-lg text-sm bg-white text-black placeholder-gray-500 resize-none focus:outline-none focus:border-gray-600"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowClaimModal(false)}
                  className="flex-1 bg-black text-white py-2 rounded-lg text-sm font-medium transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg text-sm font-medium transition flex items-center justify-center gap-2"
                >
                  <Phone size={16} />
                  Enviar Reclamo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}