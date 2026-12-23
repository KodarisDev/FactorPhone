/* eslint-disable @next/next/no-img-element -- optimized local WebP assets with responsive layout */
"use client";
import Link from "next/link";
import {ArrowRight,ArrowUpRight,Menu,X,ShoppingBag,Search} from "lucide-react";
import {useEffect,useRef,useState} from "react";
import {usePathname} from "next/navigation";
import {useCart} from "@/context/cart";
import ThemeToggle from "./ThemeToggle";
import { CATEGORIES } from "@/data/categories";
const NAV=[["Catálogo","/catalogo"],["Reparaciones","/reparaciones"],["Cambiazos","/cambiazos"],["Financiamiento","/financiamiento"],["Contacto","/contacto"]];
export default function Header(){
 const [open,setOpen]=useState(false);
 const pathname=usePathname();const dialog=useRef<HTMLDialogElement>(null);const closeButton=useRef<HTMLButtonElement>(null);const {count}=useCart();
 useEffect(()=>{const d=dialog.current;if(!d)return;if(open){if(!d.open){d.showModal();closeButton.current?.focus({preventScroll:true})}const prev=document.body.style.overflow;document.body.style.overflow="hidden";return ()=>{document.body.style.overflow=prev;if(d.open)d.close()}}else if(d.open)d.close()},[open]);
 return <>
 <header className="site-header">
  <div className="container-wide flex min-h-[72px] items-center justify-between gap-3">
    <Link href="/" aria-label="FactorPhone, inicio" className="brand-mark shrink-0"><img src="/assets/brand/logo-dark.webp" alt="FactorPhone" className="logo-dark"/><img src="/assets/brand/logo-light.webp" alt="FactorPhone" className="logo-light"/></Link>
    <nav className="hidden lg:flex items-center justify-center gap-6 text-sm font-medium" aria-label="Navegación principal">{NAV.map(([label,href])=><Link key={href} href={href} aria-current={pathname===href?"page":undefined}>{label}</Link>)}</nav>
    <div className="flex items-center gap-2">
      <Link href="/catalogo" className="hidden md:grid h-11 w-11 place-items-center" aria-label="Buscar equipos"><Search size={23}/></Link>
      <ThemeToggle/>
      <Link className="relative grid h-11 w-11 place-items-center" href="/cart" aria-label={`Carrito, ${count} productos`}><ShoppingBag size={23}/>{count>0&&<span className="absolute right-0 top-0 bg-brand text-white text-[10px] rounded-full px-1.5 py-.5">{count}</span>}</Link>
      <div className="hidden xl:block"><Link href="/catalogo" className="pill pill-dark">Ver equipos <ArrowRight size={17} className="text-brand"/></Link></div>
      <button type="button" className="glass rounded-full h-11 w-11 grid place-items-center lg:hidden" onClick={()=>setOpen(true)} aria-label="Abrir menú" aria-expanded={open}><Menu size={23}/></button>
    </div>
  </div>
 </header>
 <dialog ref={dialog} onCancel={()=>setOpen(false)} className="mobile-menu" aria-label="Menú principal">
  <div className="flex items-center justify-between px-5 pt-4 pb-5 border-b border-line">
    <Link onClick={()=>setOpen(false)} href="/" className="brand-mark"><img src="/assets/brand/logo-dark.webp" alt="FactorPhone" className="logo-dark"/><img src="/assets/brand/logo-light.webp" alt="FactorPhone" className="logo-light"/></Link>
    <button ref={closeButton} className="glass w-11 h-11 rounded-full grid place-items-center" aria-label="Cerrar menú" onClick={()=>setOpen(false)}><X/></button>
  </div>
  <nav className="p-5 space-y-2" aria-label="Navegación móvil">{NAV.map(([label,href],i)=><Link style={{animationDelay:`${i*40}ms`}} onClick={()=>setOpen(false)} href={href} key={href} className="menu-entry flex justify-between items-center py-4 text-2xl font-semibold border-b border-line">{label}<ArrowRight size={23}/></Link>)}
  <div className="pt-6"><p className="text-mute text-sm mb-4">Explorar equipos</p><div className="grid grid-cols-2 gap-3">{CATEGORIES.map(c=><Link onClick={()=>setOpen(false)} key={c.slug} href={`/categoria/${c.slug}`} className="glass rounded-2xl flex justify-between items-center px-4 py-3 text-sm">{c.name}<ArrowUpRight size={16}/></Link>)}</div></div>
  <Link href="/reparacion-movil" onClick={()=>setOpen(false)} className="pill pill-red mt-8">Reparación donde estés <ArrowRight size={18}/></Link>
  </nav>
 </dialog>
 </>
}
