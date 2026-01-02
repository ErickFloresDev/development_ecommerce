// usa de app\categoria\[slug]\page.tsx para el header
"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { ShoppingCart, Menu, X, Home, User, Footprints, Baby, HandHeart, Users, } from "lucide-react"
import { useCart } from "@/hooks/use-cart"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

    useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'; // Desactiva el desplazamiento
    } else {
      document.body.style.overflow = 'auto'; // Activa el desplazamiento
    }

    // Limpieza al desmontar el componente
    return () => {
      document.body.style.overflow = 'auto'; // Asegúrate de restaurar el desplazamiento
    };
  }, [isMenuOpen]);
  
  const { cart } = useCart()
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl sm:text-2xl font-bold tracking-tight">
            SNEAKER
          </Link>

          {/* Desktop Menu */}
          {/* 
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm hover:text-muted-foreground transition">
              Inicio
            </Link>
            <Link href="/categoria/general" className="text-sm hover:text-muted-foreground transition">
              Todos
            </Link>
            <Link href="/categoria/hombre" className="text-sm hover:text-muted-foreground transition">
              Hombre
            </Link>
            <Link href="/categoria/mujer" className="text-sm hover:text-muted-foreground transition">
              Mujer
            </Link>
            <Link href="/categoria/unisex" className="text-sm hover:text-muted-foreground transition">
              Unisex
            </Link>
            <Link href="/categoria/nino" className="text-sm hover:text-muted-foreground transition">
              Niños
            </Link>
          </nav>
           */}

          {/* Right Actions */}
          <div className="flex items-center gap-4 sm:gap-4">
            {/* <button className="p-1.5 sm:p-2 hover:bg-muted rounded-lg transition">
              <Search size={22} className="sm:w-5 sm:h-5" />
            </button> */}
            <Link href="/carrito" className="relative p-1.5 sm:p-2 hover:bg-muted rounded-lg transition">
              <ShoppingCart size={22} className="sm:w-5 sm:h-5" />
              {cartCount > 0 && (
                <span className="absolute bottom-5 left-5 bg-black text-primary-foreground rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center text-xs">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button 
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-1.5 sm:p-2 hover:bg-muted rounded-lg transition"
            >
              {isMenuOpen ? <X size={22} className="sm:w-5 sm:h-5" /> : <Menu size={22} className="sm:w-5 sm:h-5" />}
            </button>
            */}
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <div 
              className="md:hidden fixed inset-0 bg-black/70 backdrop-blur-sm z-40 animate-fadeIn"
              onClick={() => setIsMenuOpen(false)}
            />

            {/* Menu */}
            <nav className="md:hidden absolute top-full left-0 right-0 mt-2 mx-4 bg-white rounded-2xl shadow-2xl overflow-hidden z-50 animate-slideDown">
              <div className="py-2">
                <Link 
                  href="/" 
                  className="flex items-center px-4 py-3.5 text-sm font-medium text-gray-800 hover:bg-gray-50 active:bg-gray-100 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gray-100 mr-3">
                    <Home className="w-5 h-5 text-gray-600" />
                  </div>
                  <span>Inicio</span>
                </Link>

                <div className="h-px bg-gray-100 mx-4 my-1"></div>

                <Link 
                  href="/categoria/general" 
                  className="flex items-center px-4 py-3.5 text-sm font-medium text-gray-800 hover:bg-gray-50 active:bg-gray-100 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gray-100 mr-3">
                    <Users className="w-5 h-5 text-gray-600" />
                  </div>
                  <span>Todos</span>
                </Link>

                <Link 
                  href="/categoria/hombre" 
                  className="flex items-center px-4 py-3.5 text-sm font-medium text-gray-800 hover:bg-gray-50 active:bg-gray-100 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gray-100 mr-3">
                    <User className="w-5 h-5 text-gray-600" />
                  </div>
                  <span>Hombre</span>
                </Link>

                <Link 
                  href="/categoria/mujer" 
                  className="flex items-center px-4 py-3.5 text-sm font-medium text-gray-800 hover:bg-gray-50 active:bg-gray-100 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gray-100 mr-3">
                    <HandHeart className="w-5 h-5 text-gray-600" />
                  </div>
                  <span>Mujer</span>
                </Link>

                <Link 
                  href="/categoria/unisex" 
                  className="flex items-center px-4 py-3.5 text-sm font-medium text-gray-800 hover:bg-gray-50 active:bg-gray-100 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gray-100 mr-3">
                    <Footprints className="w-5 h-5 text-gray-600" />
                  </div>
                  <span>Unisex</span>
                </Link>

                <Link 
                  href="/categoria/nino" 
                  className="flex items-center px-4 py-3.5 text-sm font-medium text-gray-800 hover:bg-gray-50 active:bg-gray-100 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gray-100 mr-3">
                    <Baby className="w-5 h-5 text-gray-600" />
                  </div>
                  <span>Niños</span>
                </Link>
              </div>

              <style jsx>{`
                @keyframes slideDown {
                  from {
                    opacity: 0;
                    transform: translateY(-10px);
                  }
                  to {
                    opacity: 1;
                    transform: translateY(0);
                  }
                }

                @keyframes fadeIn {
                  from {
                    opacity: 0;
                  }
                  to {
                    opacity: 1;
                  }
                }

                .animate-slideDown {
                  animation: slideDown 0.2s ease-out;
                }

                .animate-fadeIn {
                  animation: fadeIn 0.2s ease-out;
                }
              `}</style>
            </nav>
          </>
        )}
      </div>
    </header>
  )
}
