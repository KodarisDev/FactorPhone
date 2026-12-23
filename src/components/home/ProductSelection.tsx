"use client";
import { useState } from "react";
import Link from "next/link";
import {ArrowUpRight,ShoppingBag} from "lucide-react";
import {useCart} from "@/context/cart";
import {waLink} from "@/lib/config";
import type { Product } from "@/data/products";
export default function ProductSelection({product}:{product:Product}){
 const {add}=useCart(); const [added,setAdded]=useState(false);
 const [variant,setVariant]=useState(product.variants[0]?.label||"");
 const [color,setColor]=useState(product.colors[0]||"");
 return <div className="mt-7 space-y-7">
 <fieldset><legend className="mb-3 font-semibold">Configuración</legend><div className="flex flex-wrap gap-2">{product.variants.map(v=><button key={v.label} onClick={()=>setVariant(v.label)} aria-pressed={variant===v.label} className={`rounded-2xl border px-4 py-3 ${variant===v.label?"border-brand":"border-line"}`}>{v.label}</button>)}</div></fieldset>
 <fieldset><legend className="mb-3 font-semibold">Color</legend><div className="flex flex-wrap gap-2">{product.colors.map(c=><button key={c} onClick={()=>setColor(c)} aria-pressed={color===c} className={`rounded-full border px-4 py-3 ${color===c?"border-brand":"border-line"}`}>{c}</button>)}</div></fieldset>
 <p className="text-sm text-mute">Las configuraciones son referencias; consulta precio y disponibilidad.</p><div className="flex flex-wrap gap-3"><button className="pill pill-red" onClick={()=>{add({slug:product.slug,variant,color});setAdded(true)}}><ShoppingBag size={18}/>{added?"Agregado al carrito":"Agregar al carrito"}</button><a className="pill pill-light" href={waLink("sales",`Hola, quiero consultar el precio y disponibilidad de ${product.name}. Configuración: ${variant}. Color: ${color}.`)} target="_blank" rel="noreferrer">Cotizar equipo<ArrowUpRight size={17}/></a></div>{added&&<Link href="/cart" className="text-brand inline-flex">Ver carrito →</Link>}
 </div>
}
