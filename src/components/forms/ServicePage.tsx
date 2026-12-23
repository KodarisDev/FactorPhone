import Link from "next/link";
import Img from "@/components/ui/Img";
import ServiceForm,{ServiceKind} from "./ServiceForm";
const content={
 repair:{title:"Vuelve a disfrutar tu celular.",text:"Si tu equipo tiene problemas, podemos ayudarte a evaluar la reparación. Trae tu celular a la tienda o consulta nuestra unidad móvil.",img:"/assets/services/repair.webp"},
 mobile:{title:"Reparación donde estés.",text:"Solicita una visita de nuestro servicio móvil. Consulta con el equipo la disponibilidad, cobertura y precio antes de confirmar.",img:"/assets/services/van.webp"},
 unlock:{title:"Conecta tu equipo.",text:"Consulta opciones de desbloqueo de operador para tu propio celular. Te indicaremos qué datos necesitamos para evaluar la compatibilidad.",img:"/assets/services/repair.webp"},
 trade:{title:"Cambia de equipo, sin empezar de cero.",text:"Entrega tu celular actual como parte de pago. El valor dependerá de la evaluación del equipo y del modelo que elijas.",img:"/assets/categorias/iPhone.webp"},
 finance:{title:"Tu próximo equipo, a tu ritmo.",text:"Comunícate con nuestro departamento de financiamientos para consultar opciones y requisitos. Todas las condiciones se confirman directamente con la tienda.",img:"/assets/productos/iphone/iphone-17-pro-max.webp"},
} as const;
export default function ServicePage({kind}:{kind:ServiceKind}){const c=content[kind];return <main className="container-wide py-12 md:py-20"><Link href="/" className="text-mute text-sm">← Inicio</Link><div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)]"><div><h1 className="section-title">{c.title}</h1><p className="section-copy mt-5">{c.text}</p><div className="mt-8 relative rounded-[28px] overflow-hidden bg-soft aspect-[4/3]"><Img src={c.img} alt="" className={`h-full w-full ${["trade","finance"].includes(kind)?"object-contain p-10":"object-cover"}`}/>{kind==="mobile"&&<small className="absolute bottom-3 right-3 text-white bg-black/60 rounded-md p-1">Imagen ilustrativa</small>}</div></div><ServiceForm kind={kind}/></div></main>}
