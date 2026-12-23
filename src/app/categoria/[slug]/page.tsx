import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES,categoryBySlug } from "@/data/categories";
import CatalogBrowser from "@/components/home/CatalogBrowser";
export function generateStaticParams(){return CATEGORIES.map(c=>({slug:c.slug}))}
export default async function Category({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const c=categoryBySlug(slug);if(!c)notFound();return <main className="container-wide py-14"><Link href="/catalogo" className="text-mute">← Catálogo</Link><h1 className="mt-6 text-5xl font-semibold tracking-tight">{c.name}</h1><p className="mt-4 mb-10 text-mute">{c.blurb}</p><CatalogBrowser category={slug}/></main>}
