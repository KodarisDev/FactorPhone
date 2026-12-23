import Link from "next/link";
import {ArrowRight,ArrowUpRight,Truck,WalletCards,MapPin,RefreshCw} from "lucide-react";
import {CATEGORIES,categoryImage} from "@/data/categories";
import {PRODUCTS,productImage} from "@/data/products";
import {STORE,waLink} from "@/lib/config";
import Img from "@/components/ui/Img";
const featured=PRODUCTS.filter(p=>["iphone-17-pro-max","macbook-air-13-m4","galaxy-s25-ultra","airpods-pro-3","ipad-air-m3"].includes(p.slug));
export default function HomeSections(){return <>
 <section className="container-wide section-space" id="catalogo">
  <div className="text-center"><h2 className="section-title">Encuentra tu próximo equipo.</h2><p className="section-copy mt-4 mx-auto">Explora las categorías y elige lo que necesitas.</p></div>
  <div className="mt-11 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 md:gap-5">{[...CATEGORIES].sort((a,b)=>["iphone","samsung","tablets","laptops","apple-watch","airpods","accesorios"].indexOf(a.slug)-["iphone","samsung","tablets","laptops","apple-watch","airpods","accesorios"].indexOf(b.slug)).map(c=><Link key={c.slug} className="category-tile group" href={`/categoria/${c.slug}`}><div className="w-full h-32 md:h-40 grid place-items-center"><Img src={categoryImage(c)} alt="" className="h-full w-full max-w-[165px] object-contain transition-transform duration-500 group-hover:scale-105"/></div><h3 className="mt-6 text-lg md:text-xl font-semibold">{c.name}</h3><span className="mt-2 text-mute text-xs flex items-center gap-1">Ver categoría <ArrowRight size={13}/></span></Link>)}</div>
  <div className="mt-8 text-center"><Link href="/catalogo" className="pill pill-red">Explorar catálogo completo <ArrowRight size={17}/></Link></div>
 </section>
 <section className="container-wide section-space">
  <h2 className="section-title text-center">Equipos que vale<br className="hidden sm:block"/> la pena descubrir.</h2>
  <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
   {featured.map((p,i)=><Link key={p.slug} href={`/producto/${p.slug}`} className={`group flex flex-col items-center justify-between min-w-0 rounded-[27px] bg-soft p-5 md:p-8 text-center ${i===0?"col-span-2 md:row-span-2":""}`}>
      <div className={`w-full grid place-items-center ${i===0?"min-h-[230px] md:min-h-[390px]":"min-h-[125px]"}`}><Img alt={p.name} src={productImage(p)} className={`object-contain group-hover:scale-105 transition-transform duration-500 ${i===0?"max-h-[350px] max-w-full":"max-h-[165px] max-w-full"}`}/></div>
      <div><h3 className={`mt-5 font-semibold tracking-tight ${i===0?"text-3xl":"text-lg"}`}>{p.name}</h3><p className="text-sm text-mute mt-2">Consultar disponibilidad</p><span className="inline-flex mt-4 glass rounded-full p-3"><ArrowUpRight size={17}/></span></div>
   </Link>)}
  </div>
 </section>
 <section className="container-wide section-space">
  <div className="overflow-hidden rounded-[32px] bg-soft grid md:grid-cols-2">
   <div className="flex flex-col justify-center p-7 md:p-12 lg:p-16"><h2 className="section-title">La reparación va hacia ti.</h2><p className="section-copy mt-4">No siempre hace falta ir a la tienda. Consulta nuestro servicio móvil y coordina una visita donde estés.</p><div className="mt-7"><Link className="pill pill-red" href="/reparacion-movil">Solicitar reparación móvil <ArrowRight size={17}/></Link></div></div>
   <div className="relative min-h-[280px] md:min-h-[440px] order-first md:order-last"><Img src="/assets/services/van.webp" alt="Ilustración de reparación en una unidad móvil" className="absolute inset-0 w-full h-full object-cover"/><small className="absolute right-3 bottom-3 bg-black/60 text-white px-2 py-1 rounded-md text-[10px]">Imagen ilustrativa</small></div>
  </div>
 </section>
 <section className="container-wide section-space">
  <div className="grid md:grid-cols-2 gap-5">
   <div className="bg-soft rounded-[30px] overflow-hidden"><div className="min-h-[240px] relative"><Img src="/assets/services/repair.webp" alt="Reparación de celular" className="absolute inset-0 w-full h-full object-cover"/></div><div className="p-7 md:p-9"><h2 className="text-3xl font-semibold tracking-tight">Tu equipo, de vuelta.</h2><p className="section-copy mt-4">Consulta reparaciones, pantallas, baterías y desbloqueos de operador.</p><div className="mt-6 flex gap-2 flex-wrap"><Link href="/reparaciones" className="pill pill-dark">Reparaciones<ArrowRight size={16}/></Link><Link href="/desbloqueos" className="pill pill-light">Desbloqueos<ArrowRight size={16}/></Link></div></div></div>
   <div className="bg-soft rounded-[30px] flex flex-col justify-center p-8 md:p-12"><RefreshCw size={38} className="text-brand" strokeWidth={1.6}/><h2 className="mt-7 section-title">Tu celular cuenta.</h2><p className="section-copy mt-4">Entrega tu equipo actual como parte del pago del siguiente. Consulta su evaluación y la diferencia.</p><div className="mt-7"><Link href="/cambiazos" className="pill pill-red">Consultar cambiazo <ArrowRight size={17}/></Link></div></div>
  </div>
 </section>
 <section className="container-wide section-space"><h2 className="section-title text-center">Compra a tu manera.</h2><div className="mt-9 grid md:grid-cols-3 gap-8">
  <article className="text-center p-6"><WalletCards className="mx-auto text-brand" size={40}/><h3 className="mt-5 text-2xl font-semibold">Métodos de pago</h3><p className="mt-3 text-mute">{STORE.payments.join(", ")}.</p><Link className="mt-5 inline-flex items-center gap-2" href="/financiamiento">Consultar financiamiento <ArrowUpRight size={16}/></Link></article>
  <article className="text-center p-6"><Truck className="mx-auto text-brand" size={40}/><h3 className="mt-5 text-2xl font-semibold">Envíos nacionales</h3><p className="mt-3 text-mute">Recibe tu equipo donde estés. Consulta el costo de envío.</p><a href={waLink("sales","Hola, quiero consultar sobre envíos nacionales.")} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2">Consultar envío <ArrowUpRight size={16}/></a></article>
  <article className="text-center p-6"><MapPin className="mx-auto text-brand" size={40}/><h3 className="mt-5 text-2xl font-semibold">Visítanos</h3><p className="mt-3 text-mute">El Factor y FactorPhone+ Nagua.</p><Link href="/contacto" className="mt-5 inline-flex items-center gap-2">Ver contacto <ArrowUpRight size={16}/></Link></article>
 </div></section>
 </>}
