"use client";
import {useMemo,useState} from "react";
import {Search} from "lucide-react";
import {PRODUCTS} from "@/data/products";
import {CATEGORIES} from "@/data/categories";
import ProductGrid from "./ProductGrid";
export default function CatalogBrowser({category=""}:{category?:string}){
 const [query,setQuery]=useState("");const [selected,setSelected]=useState(category);const [sort,setSort]=useState("featured");
 const result=useMemo(()=>{const q=query.trim().toLowerCase();const list=PRODUCTS.filter(p=>(!selected||p.category===selected)&&(!q||[p.name,p.series,p.category,p.description].some(x=>x.toLowerCase().includes(q))));if(sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name,"es"));return list},[query,selected,sort]);
 return <>
  <div className="mt-8 flex flex-col md:flex-row gap-3 md:items-center"><label className="relative w-full md:max-w-[550px]"><span className="sr-only">Buscar equipos</span><Search className="absolute left-4 top-[15px] text-mute" size={20}/><input value={query} onChange={e=>setQuery(e.target.value)} className="field !pl-12" placeholder="Buscar iPhone, Samsung, accesorios…"/></label><label className="flex items-center gap-2 text-sm text-mute md:ml-auto">Ordenar<select className="field !w-auto" value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Destacados</option><option value="name">Nombre A–Z</option></select></label></div>
  <div className="flex gap-2 flex-wrap mt-5" aria-label="Filtrar categorías">{[{slug:"",name:"Todos"},...CATEGORIES].map(c=><button key={c.slug} className={`pill ${selected===c.slug?"pill-red":"glass"}`} onClick={()=>setSelected(c.slug)} aria-pressed={selected===c.slug}>{c.name}</button>)}</div>
  <p className="text-sm text-mute my-7">{result.length} {result.length===1?"modelo":"modelos"}</p>{result.length?<ProductGrid products={result}/>:<p className="text-mute py-12">No encontramos un modelo con esa búsqueda.</p>}
 </>
}
