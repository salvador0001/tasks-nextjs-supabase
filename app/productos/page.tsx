"use client"

import { useState } from "react";
import { ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Perfumeria de Linea",
    price: "$2,499",
    image: "https://imgs.search.brave.com/7q8Gt0JdyL_Ak3vDnoJS73yPY_DST3dcj2MZn1168h8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9maW1n/cy5uZXQvbWRpbWcv/bmV3cy9lcy81NzMx/L3NvY2lhbC41NzMx/LTY0MHgzMzUuanBn"
  },
  {
    id: 2,
    name: "Relojeria Pagani",
    price: "$2,549",
    image: "https://imgs.search.brave.com/KhGXiQTNYKBYrA17qTFhWR5Hp5PABn6_gyaikE_TI5g/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9wYWdh/bmlkZXNpZ25lcy5j/b20vY2RuL3Nob3Av/ZmlsZXMvUmVsb2pl/c19jb25fQ3Jvbm9n/cmFmb19QYWdhbmlf/RGVzaWduX0VzcGFu/YV82NDB4LnBuZz92/PTE2NjMzNDM0NDk"
  }
];

export default function Productos() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % products.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + products.length) % products.length);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center py-12 px-6 bg-zinc-950">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-white tracking-tight">
          Menú de  <span className="text-blue-500">Productos</span>
        </h1>
      </div>

      {/* Contenedor principal con 'overflow-hidden' para ocultar las imágenes que no están a la vista */}
      <div className="relative w-full max-w-4xl h-[500px] overflow-hidden rounded-3xl border border-white/10 shadow-2xl group">

        {/* 
          1. 'flex' las forma a todas en una fila infinita a la derecha.
          2. 'transition-transform' hace que cuando se muevan, se deslicen suave y no de golpe.
          3. 'translateX' es el que hace la magia: empuja toda la fila a la izquierda 
             según qué producto queramos ver (0%, 100%, 200%, etc).
        */}
        <div
          className="flex h-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {products.map((product) => (
            <div key={product.id} className="min-w-full h-full relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-8 md:p-12">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">{product.name}</h2>
                <div className="flex items-center gap-4">
                  <p className="text-2xl text-blue-400 font-medium">{product.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-white hover:text-black p-4 rounded-full border border-white/20 backdrop-blur-sm transition-all duration-300 opacity-0 group-hover:opacity-100 z-10"
        >
          <ChevronLeft size={28} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-white hover:text-black p-4 rounded-full border border-white/20 backdrop-blur-sm transition-all duration-300 opacity-0 group-hover:opacity-100 z-10"
        >
          <ChevronRight size={28} />
        </button>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
          {products.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-1.5 rounded-full transition-all duration-500 ${index === currentIndex ? 'w-10 bg-blue-500' : 'w-4 bg-white/30 hover:bg-white/50'
                }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
