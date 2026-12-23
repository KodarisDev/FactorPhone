"use client";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
export default function ThemeToggle(){
 const [light,setLight]=useState(false);
 useEffect(()=>{ const sync=()=>setLight(document.documentElement.dataset.theme==="light");sync(); },[]);
 function toggle(){const mode=light?"dark":"light";document.documentElement.dataset.theme=mode;try{localStorage.setItem("factorphone-theme",mode)}catch{}setLight(!light);}
 return <button className="glass rounded-full grid h-11 w-11 place-items-center" aria-label={light?"Cambiar a modo oscuro":"Cambiar a modo claro"} onClick={toggle}>{light?<Moon size={20}/>:<Sun size={20}/>}</button>
}
