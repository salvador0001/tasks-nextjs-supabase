import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Importamos una fuente de Google
import "./globals.css"; // AQUÍ se cargan todos los estilos de Tailwind para TODA la app

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mi Tarea de Next.js",
  description: "Información de usuario y productos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      {/* 
        Al aplicar la fuente 'inter' y clases de Tailwind al body, 
        aseguramos consistencia visual en todas las páginas.
      */}
      <body className={`${inter.className} min-h-full bg-zinc-950 text-white`}>
        {/* Barra de navegación con efecto Sticky (se queda pegada arriba) */}
        <nav className="flex items-center justify-center gap-8 py-6 border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-50">
          <a href="/" className="hover:text-blue-400 transition-colors font-medium">Inicio</a>
          <a href="/productos" className="hover:text-blue-400 transition-colors font-medium">Productos</a>
        </nav>

        {/* 'children' representa el contenido de cada página (page.tsx) */}
        <main>{children}</main>
      </body>
    </html>
  );
}
