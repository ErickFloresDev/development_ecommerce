"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const slides = [
  {
    id: 1,
    title: "Nuevas Colecciones",
    subtitle: "Descubre los últimos lanzamientos",
    image: "https://images.unsplash.com/photo-1559186293-d67beec88ef9?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE3fHx8ZW58MHx8fHx8",
  },
  {
    id: 2,
    title: "Ofertas Especiales",
    subtitle: "Hasta 40% de descuento",
    image: "https://acdn-us.mitiendanube.com/stores/002/801/569/products/80639903728b4a95b58971dd3095b75f72d714a3be153b8bbe71cf005a7715cd1731351-d08efa37f15acf3b1c16748944190726-640-01-ec8400264cd242c65216751927618140-640-0.png",
  },
  {
    id: 3,
    title: "Marcas Premium",
    subtitle: "Calidad garantizada",
    image: "https://img.kwcdn.com/product/fancy/d30189e4-6264-47d2-adf7-a9cd4853d6e6.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",
  },
]

export function BannerCarousel() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [slides.length])


  const prev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
  const next = () => setCurrent((prev) => (prev + 1) % slides.length)

  return (
    <div className="relative w-full bg-white overflow-hidden">
      

      <div className="relative lg:h-[650px]">
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`transition-all duration-1000 ease-in-out transform ${idx === current ? "opacity-100 relative z-10" : "opacity-0 absolute inset-0 z-0"
              } ${idx === current ? "opacity-0 translate-x-0 z-0"
                                  : "opacity-0 translate-x-10 z-0"}`}
          >
            {/* Mobile Layout: Image + Content below */}
            <div className="lg:hidden">
              <div className="relative h-[400px] sm:h-[450px] overflow-hidden">
                <img
                  src={slide.image || "/placeholder.svg"}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />

                {/* Mobile Navigation Arrows - On image */}
                  {/* <div className="lg:hidden absolute bottom-4 right-4 flex gap-2 z-20">
                    <button
                      onClick={prev}
                      className="bg-black/40 backdrop-blur-sm p-2.5 transition-colors hover:bg-black/60"
                      aria-label="Previous slide"
                    >
                      <ChevronLeft className="w-4 h-4 text-white" />
                    </button>
                    <button
                      onClick={next}
                      className="bg-black/40 backdrop-blur-sm p-2.5 transition-colors hover:bg-black/60"
                      aria-label="Next slide"
                    >
                      <ChevronRight className="w-4 h-4 text-white" />
                    </button>
                  </div> */}
              </div>

              {/* Mobile Progress Indicators - Above everything */}
              <div className="lg:hidden flex justify-center gap-3 py-6 bg-white">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrent(idx)}
                    className="group relative"
                    aria-label={`Go to slide ${idx + 1}`}
                  >
                    <div
                      className={`h-0.5 transition-all duration-300 ${idx === current ? "w-12 bg-black" : "w-8 bg-gray-300 group-hover:bg-gray-400"
                        }`}
                    />
                  </button>
                ))}
              </div>
              <div className="bg-white p-6 sm:p-8">
                <div className="space-y-3 sm:space-y-4 max-w-lg">
                  <p className="text-gray-500 text-xs sm:text-sm font-light tracking-[0.2em] uppercase">
                    {slide.subtitle}
                  </p>
                  <h2 className="text-gray-900 text-3xl sm:text-4xl font-light tracking-tight leading-tight mb-8">
                    {slide.title}
                  </h2>
                  <a href="/categoria/general" className="bg-black text-white px-8 py-3 text-sm font-medium tracking-wide uppercase hover:bg-gray-800 transition-all duration-300">
                    Explorar
                  </a>
                </div>
              </div>
            </div>

            {/* Desktop Layout: Horizontal split */}
            <div className="hidden lg:grid lg:grid-cols-2 h-full">
              {/* Image side */}
              <div className="relative overflow-hidden bg-gray-50">
                <img
                  src={slide.image || "/placeholder.svg"}
                  alt={slide.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                />
              </div>

              {/* Content side */}
              <div className="flex items-center justify-center bg-white p-12 xl:p-20">
                <div className="max-w-md space-y-6">
                  <div className="space-y-2">
                    <p className="text-gray-500 text-sm font-light tracking-[0.3em] uppercase">
                      {slide.subtitle}
                    </p>
                    <h2 className="text-5xl xl:text-6xl font-light text-gray-900 tracking-tight leading-none">
                      {slide.title}
                    </h2>
                  </div>
                  <div className="h-px w-12 bg-gray-900" />
                  <button className="group relative overflow-hidden bg-black text-white px-10 py-4 text-sm font-medium tracking-wider uppercase hover:text-gray-900">
                    <span className="relative z-10">Descubrir Más</span>
                    <div className="absolute inset-0 text-gray-900 bg-white border border-black transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    <a href="/categoria/general" className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 tracking-wider">
                        Descubrir Más
                    </a>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Controls - Desktop only */}
        <div className="hidden lg:flex absolute top-1/2 -translate-y-1/2 w-full justify-between px-8 z-20">
          <button
            onClick={prev}
            className="group bg-white/90 hover:bg-black p-4 transition-all duration-300"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5 text-black group-hover:text-white transition-colors" />
          </button>
          <button
            onClick={next}
            className="group bg-white/90 hover:bg-black p-4 transition-all duration-300"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5 text-black group-hover:text-white transition-colors" />
          </button>
        </div>

        {/* Desktop Progress Indicators */}
        <div className="hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 gap-3 z-20">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className="group relative"
              aria-label={`Go to slide ${idx + 1}`}
            >
              <div
                className={`h-0.5 transition-all duration-300 ${idx === current ? "w-12 bg-white" : "w-8 bg-white/40 group-hover:bg-white/60"
                  }`}
              />
            </button>
          ))}
        </div>

        
      </div>
    </div>
  )
}
