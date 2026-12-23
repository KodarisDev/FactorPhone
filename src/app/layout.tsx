import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PwaRegister from "@/components/layout/PwaRegister";
import {CartProvider} from "@/context/cart";
const inter=Inter({subsets:["latin"],variable:"--font-inter",display:"swap"});
export const metadata: Metadata={metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL??(process.env.VERCEL_URL?`https://${process.env.VERCEL_URL}`:"https://factorphone-propuesta.vercel.app")),icons:{icon:"/assets/brand/icon-192.png",apple:"/assets/brand/icon-apple.png"},manifest:"/manifest.webmanifest",openGraph:{title:"FactorPhone | Tu próxima conexión",description:"Equipos, accesorios y reparación donde estés.",type:"website",locale:"es_DO",siteName:"FactorPhone"},twitter:{card:"summary_large_image"},title:{default:"FactorPhone | Tu próxima conexión",template:"%s | FactorPhone"},description:"Venta de equipos, reparación móvil, desbloqueos, accesorios, cambiazos y envíos nacionales.",robots:{index:false,follow:false}};
export const viewport:Viewport={width:"device-width",initialScale:1,themeColor:[{media:"(prefers-color-scheme: dark)",color:"#111214"},{media:"(prefers-color-scheme: light)",color:"#111214"}]};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="es" className={inter.variable} data-theme="dark" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:"try{var t=localStorage.getItem('factorphone-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}"}}/></head><body><CartProvider><Header/>{children}<Footer/><PwaRegister/></CartProvider></body></html>
}
