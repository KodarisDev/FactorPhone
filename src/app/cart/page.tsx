"use client";
import Link from "next/link";
import {useState} from "react";
import {Trash2,Minus,Plus,ArrowUpRight,ShoppingBag} from "lucide-react";
import {useCart,keyOf} from "@/context/cart";
import {productBySlug,productImage} from "@/data/products";
import {STORE,waLink} from "@/lib/config";
import Img from "@/components/ui/Img";
export default function CartPage(){
 const {items,change,count,ready}=useCart();
 const [delivery,setDelivery]=useState("Retiro en tienda");
 const [payment,setPayment]=useState("Por confirmar");
 const [sector,setSector]=useState("");
 const list=items.map(i=>({i,p:productBySlug(i.slug)})).filter(x=>x.p!==undefined);
 const msg=`Hola, quiero cotizar estos equipos en FactorPhone:\n${list.map(({i,p})=>`• ${i.qty} × ${p!.name} — ${i.variant} · ${i.color}`).join("\n")}\nEntrega: ${delivery}${delivery==="Envío nacional"&&sector?` · ${sector}`:""}\nMétodo de pago: ${payment}\n¿Me confirman precio y disponibilidad?`;
 return <main className="container-wide py-14"><h1 className="section-title">Tu carrito.</h1><p className="mt-3 text-mute">Selecciona los equipos que deseas cotizar.</p>
 {!ready?<p className="mt-8 text-mute">Cargando carrito…</p>:!list.length?<div className="my-14 bg-soft rounded-[28px] p-10 text-center"><ShoppingBag className="mx-auto mb-4" size={44}/><h2 className="text-2xl font-semibold">Tu carrito está vacío.</h2><Link href="/catalogo" className="pill pill-red mt-6">Ver catálogo</Link></div>:<div className="grid grid-cols-1 mt-8 gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,.7fr)]"><div className="space-y-3">{list.map(({i,p})=><article key={keyOf(i)} className="rounded-[24px] bg-soft p-4 sm:p-6 flex items-center gap-4"><div className="shrink-0 w-[80px] h-[80px] sm:w-[120px] sm:h-[120px] rounded-xl product-image p-2"><Img src={productImage(p!)} alt={p!.name} className="w-full h-full object-contain"/></div><div className="min-w-0 flex-1"><Link href={`/producto/${i.slug}`} className="font-semibold text-lg">{p!.name}</Link><p className="text-sm text-mute mt-1">{i.variant} · {i.color}</p><div className="mt-3 flex items-center gap-3"><button className="glass w-8 h-8 rounded-full grid place-items-center" aria-label="Reducir cantidad" onClick={()=>change(keyOf(i),i.qty-1)}><Minus size={16}/></button><span>{i.qty}</span><button className="glass w-8 h-8 rounded-full grid place-items-center" aria-label="Aumentar cantidad" onClick={()=>change(keyOf(i),i.qty+1)}><Plus size={16}/></button></div></div><button className="shrink-0 glass rounded-full w-10 h-10 grid place-items-center" aria-label={`Eliminar ${p!.name}`} onClick={()=>change(keyOf(i),0)}><Trash2 size={18}/></button></article>)}</div>
 <aside className="bg-soft rounded-[28px] p-6 h-fit"><h2 className="text-2xl font-semibold">Resumen de cotización</h2><p className="mt-3 text-mute">{count} {count===1?"equipo":"equipos"} · Precio por confirmar</p><form onSubmit={e=>{e.preventDefault();window.open(waLink("sales",msg),"_blank","noopener,noreferrer")}}><label className="block mt-6 text-sm">Entrega<select value={delivery} onChange={e=>setDelivery(e.target.value)} className="field mt-2"><option>Retiro en tienda</option><option>Envío nacional</option></select></label>{delivery==="Envío nacional"&&<label className="block mt-4 text-sm">Provincia o municipio<input required value={sector} onChange={e=>setSector(e.target.value)} maxLength={100} className="field mt-2" placeholder="Ej. Nagua"/></label>}<label className="block mt-4 text-sm">Método de pago<select value={payment} onChange={e=>setPayment(e.target.value)} className="field mt-2"><option>Por confirmar</option>{STORE.payments.map(p=><option key={p}>{p}</option>)}</select></label><button className="pill pill-red w-full mt-6">Cotizar por WhatsApp <ArrowUpRight size={17}/></button><p className="mt-4 text-xs text-mute">Revisa y envía el mensaje cuando estés listo. No se procesa ningún pago en la web.</p></form></aside></div>}
 </main>
}
