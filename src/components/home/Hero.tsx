/* eslint-disable @next/next/no-img-element -- optimized local WebP assets with responsive layout */
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function Hero(){
  return <section aria-label="Descubre FactorPhone">
    <div className="container-wide">
      <div className="hero-intro">
        <h1>Tu próxima conexión<br className="hidden sm:block"/> empieza en FactorPhone.</h1>
        <p>Equipos, accesorios y soluciones para tu celular. Descubre la tecnología que va contigo.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/catalogo" className="pill pill-dark">Ver catálogo <ArrowUpRight className="text-brand" size={17}/></Link>
          <Link href="/reparaciones" className="pill pill-light">Solicitar reparación <ArrowRight size={17}/></Link>
        </div>
      </div>
    </div>
    <div className="hero-media" aria-label="Ejemplos de equipos">
      <div className="hero-large"><img src="/assets/productos/airpods/airpods-max.webp" alt="AirPods Max" fetchPriority="high" /></div>
      <div className="hero-phone"><img src="/assets/productos/iphone/iphone-17-pro-max.webp" alt="iPhone 17 Pro Max" /></div>
      <div className="hero-stack"><img src="/assets/productos/airpods/airpods-pro-3.webp" alt="AirPods Pro"/><img src="/assets/categorias/Samsung.webp" alt="Samsung Galaxy"/></div>
      <div className="hero-mac"><img src="/assets/productos/apple-watch/apple-watch-ultra-3.webp" alt="Apple Watch"/><img src="/assets/productos/laptops/macbook-air-13-m4.webp" alt="MacBook Air"/></div>
    </div>
  </section>
}
