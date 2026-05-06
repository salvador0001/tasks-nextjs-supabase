"use client"

import { useState } from "react";
import { User, Phone, Mail, ChevronDown } from "lucide-react";

function Despliegue({ titulo, contenido }: { titulo: string; contenido: string }) {
  const [abierto, setAbierto] = useState(false);

  return (
    <div className="w-full border-b border-white/10">
      <button
        onClick={() => setAbierto(!abierto)}
        className="w-full py-6 flex justify-between items-center text-left group transition-all"
      >
        <span className="text-xl font-medium text-zinc-300 group-hover:text-blue-400 transition-colors">
          {titulo}
        </span>
        <ChevronDown
          className={`text-zinc-500 transition-transform duration-500 ${abierto ? "rotate-180 text-blue-400" : ""}`}
        />
      </button>

      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${abierto ? "max-h-[500px] opacity-100 pb-8" : "max-h-0 opacity-0"
          }`}
      >
        <div className="text-zinc-400 text-lg leading-relaxed">
          {contenido}
        </div>
      </div>
    </div>
  );
}

export default function Home() {

  const userInfo = [
    {
      title: "Nombre",
      value: "Salvador De La Garza Cavazos",
      icon: <User className="w-6 h-6 text-blue-400" />, // 'text-blue-400' aplica el color de la paleta de Tailwind
    },
    {
      title: "Teléfono",
      value: "+52 81-3271-0149",
      icon: <Phone className="w-6 h-6 text-green-400" />,
    },
    {
      title: "Correo",
      value: "salvadorcavazos37@gmail.com",
      icon: <Mail className="w-6 h-6 text-purple-400" />,
    }
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] py-20 px-6">

      <h1 className="text-4xl md:text-5xl font-bold mb-20 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent text-center">
        Información
      </h1>

      {/* grid-cols-1 md:grid-cols-3: 1 columna en móvil, 3 columnas en pantallas medianas (Responsive) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-8xl mb-32">
        {userInfo.map((info, index) => (
          <div
            key={index}
            /* 
               'group': Permite que los hijos reaccionen cuando pasas el mouse por el padre
               'backdrop-blur-md': Efecto de vidrio esmerilado
               'hover:border-blue-500/50': Cambia el color del borde con opacidad al 50% al pasar el mouse
            */
            className="group relative bg-zinc-900/50 border border-white/10 p-8 rounded-3xl hover:border-blue-500/50 transition-all duration-300 hover:shadow-[0_0_30px_-10px_rgba(59,130,246,0.3)]"
          >
            <div className="mb-6 inline-flex p-3 bg-zinc-800 rounded-2xl group-hover:scale-110 transition-transform duration-300">
              {info.icon}
            </div>
            <h2 className="text-zinc-400 text-sm font-medium uppercase tracking-wider mb-2">{info.title}</h2>
            <p className="text-2xl font-semibold text-white mb-4">{info.value}</p>
            {/* Decoración: 'absolute' para posicionar en una esquina específica */}
            <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-zinc-800" />
          </div>
        ))}
      </div>

      <div className="w-full max-w-3xl">
        <h2 className="text-3xl font-bold mb-10 text-white border-l-4 border-blue-500 pl-4">
          Versiones
        </h2>

        <Despliegue
          titulo="Versión NVM"
          contenido="1.2.2"

        />

        <Despliegue
          titulo="Versión NODE.JS"
          contenido="v20.20.2"

        />

      </div>
    </div>
  );
}
