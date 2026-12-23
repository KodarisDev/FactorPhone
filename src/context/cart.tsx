"use client";
import {createContext,useContext,useEffect,useState,ReactNode} from "react";
export type CartItem={slug:string;variant:string;color:string;qty:number};
type Cart={items:CartItem[];add:(item:Omit<CartItem,"qty">)=>void;change:(key:string,qty:number)=>void;count:number;ready:boolean};
const CartContext=createContext<Cart|null>(null);
const keyOf=(x:Omit<CartItem,"qty">)=>JSON.stringify([x.slug,x.variant,x.color]);
export {keyOf};
export function CartProvider({children}:{children:ReactNode}){
 const [items,setItems]=useState<CartItem[]>([]);
 const [ready,setReady]=useState(false);
 // eslint-disable-next-line react-hooks/set-state-in-effect -- browser storage is read after hydration
 useEffect(()=>{try{const raw=JSON.parse(localStorage.getItem("factorphone-cart-v1")||"[]");if(Array.isArray(raw))setItems(raw.filter(x=>typeof x?.slug==="string"&&typeof x?.variant==="string"&&typeof x?.color==="string"&&Number.isInteger(x?.qty)&&x.qty>0&&x.qty<=99).slice(0,100));}catch{}setReady(true)},[]);
 useEffect(()=>{if(ready){try{localStorage.setItem("factorphone-cart-v1",JSON.stringify(items))}catch{}}},[items,ready]);
 function add(item:Omit<CartItem,"qty">){setItems(old=>old.some(x=>keyOf(x)===keyOf(item))?old.map(x=>keyOf(x)===keyOf(item)?{...x,qty:Math.min(99,x.qty+1)}:x):[...old,{...item,qty:1}]);}
 function change(key:string,qty:number){setItems(old=>old.map(x=>keyOf(x)===key?{...x,qty:Math.min(99,qty)}:x).filter(x=>x.qty>0))}
 return <CartContext.Provider value={{items,add,change,count:items.reduce((n,x)=>n+x.qty,0),ready}}>{children}</CartContext.Provider>
}
export function useCart(){const value=useContext(CartContext);if(!value)throw Error("CartProvider missing");return value;}
