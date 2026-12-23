"use client";
import {FormEvent,useState} from "react";
import {ArrowUpRight} from "lucide-react";
import {waLink,Contact} from "@/lib/config";
export type ServiceKind="repair"|"mobile"|"unlock"|"trade"|"finance";
const FORM={
 repair:{title:"Cotiza tu reparación",contact:"repairs",intro:"Cuéntanos qué le pasa a tu equipo.",action:"reparación",extra:"Problema del equipo"},
 mobile:{title:"Solicita una visita",contact:"repairs",intro:"Coordina la disponibilidad y cobertura de la unidad móvil.",action:"reparación móvil",extra:"Problema del equipo"},
 unlock:{title:"Consulta un desbloqueo",contact:"repairs",intro:"Consulta el desbloqueo de operador de tu equipo.",action:"desbloqueo de operador",extra:"Operador actual"},
 trade:{title:"Cotiza tu cambiazo",contact:"sales",intro:"Cuéntanos qué equipo tienes y cuál te interesa.",action:"cambiazo",extra:"Equipo que quieres recibir"},
 finance:{title:"Consulta el financiamiento",contact:"finance",intro:"Conoce las opciones, condiciones y requisitos con el equipo de financiamientos.",action:"financiamiento",extra:"Equipo de interés"},
} as const;
export default function ServiceForm({kind}:{kind:ServiceKind}){
 const f=FORM[kind]; const [model,setModel]=useState(""); const [detail,setDetail]=useState("");const [sector,setSector]=useState("");
 function submit(e:FormEvent){e.preventDefault();const msg=`Hola, me interesa consultar sobre ${f.action}.\nEquipo: ${model}\n${f.extra}: ${detail}${kind==="mobile"?`\nSector o municipio: ${sector}`:""}`;window.open(waLink(f.contact as Contact,msg),"_blank","noopener,noreferrer")}
 return <form className="rounded-[28px] bg-soft p-6 md:p-9" onSubmit={submit}>
  <h2 className="text-2xl font-semibold">{f.title}</h2><p className="text-mute mt-2">{f.intro}</p>
  <label className="block mt-6 text-sm font-medium">Modelo del equipo<input className="field mt-2" required maxLength={100} value={model} onChange={e=>setModel(e.target.value)} placeholder="Ej. iPhone 15"/></label>
  <label className="block mt-5 text-sm font-medium">{f.extra}<textarea className="field mt-2" required maxLength={500} value={detail} onChange={e=>setDetail(e.target.value)} placeholder="Cuéntanos un poco más"/></label>
  {kind==="mobile"&&<label className="block mt-5 text-sm font-medium">Sector o municipio<input className="field mt-2" required maxLength={100} value={sector} onChange={e=>setSector(e.target.value)} placeholder="Ej. El Factor"/></label>}
  <button className="pill pill-red mt-6 w-full" type="submit">Continuar por WhatsApp <ArrowUpRight size={18}/></button>
  <p className="mt-4 text-xs text-mute">Podrás revisar el mensaje antes de enviarlo. No se realiza ningún cobro desde esta página.</p>
 </form>
}
