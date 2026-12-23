import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Product, productImage } from "@/data/products";
import Img from "@/components/ui/Img";
export default function ProductGrid({products}:{products:Product[]}){
 return <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">{products.map(p=><Link key={p.slug} href={`/producto/${p.slug}`} className="group flex min-w-0 flex-col rounded-[24px] bg-soft p-4 md:p-6">
   <div className="aspect-square grid place-items-center overflow-hidden rounded-[16px] product-image p-3"><Img src={productImage(p)} alt={p.name} className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"/></div>
   <p className="mt-3 text-sm text-mute">{p.series}</p>
   <h3 className="mt-1 text-lg font-semibold leading-tight md:text-xl">{p.name}</h3>
   <p className="mt-3 text-sm text-mute">Consultar disponibilidad</p>
   <span className="mt-5 flex items-center justify-between text-sm font-medium">Ver equipo <ArrowUpRight size={17}/></span>
 </Link>)}</div>
}
