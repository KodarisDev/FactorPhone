import Link from "next/link";
import { CATEGORIES, categoryImage } from "@/data/categories";
import CatalogBrowser from "@/components/home/CatalogBrowser";
import Img from "@/components/ui/Img";
export const metadata={title:"Catálogo"};
export default function CatalogPage(){return <main className="container-wide py-14">
 <h1 className="text-5xl font-semibold tracking-tight">Catálogo</h1><p className="mt-3 text-mute">Encuentra el equipo que va contigo.</p>
 <div className="mt-8 flex gap-4 overflow-x-auto pb-3">{CATEGORIES.map(c=><Link key={c.slug} href={`/categoria/${c.slug}`} className="flex w-28 shrink-0 items-center flex-col gap-3"><Img src={categoryImage(c)} alt="" className="w-full h-20 object-contain"/><span>{c.name}</span></Link>)}</div>
 <h2 className="text-2xl font-semibold mt-8">Explora los modelos</h2><CatalogBrowser/>
 </main>}
