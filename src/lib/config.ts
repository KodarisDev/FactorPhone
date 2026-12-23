export const STORE = {
 name:"FactorPhone",
 instagram:"https://www.instagram.com/factor_phone/",
 repairInstagram:"https://www.instagram.com/factorphonerep/",
 facebook:"https://www.facebook.com/FPmovil",
 email:"Factorphone5@gmail.com",
 hours:"Lunes a sábado, 8:00 a. m. – 6:00 p. m.",
 payments:["Efectivo","Tarjeta","Transferencia"],
 map:"https://maps.app.goo.gl/LPf17muTdaftgmwT7",
 address:"Plaza San Francisco de Asís, Av. José Francisco Peña Gómez, frente a D’Luz Car Wash, El Factor.",
 contacts: {
  sales:{label:"Productos y ventas",phone:"18494493909",display:"849-449-3909"},
  repairs:{label:"Reparaciones",phone:"18494390872",display:"849-439-0872"},
  finance:{label:"Financiamiento",phone:"18297032314",display:"829-703-2314"},
  nagua:{label:"FactorPhone+ Nagua",phone:"18294787151",display:"829-478-7151"},
 },
};
export type Contact = keyof typeof STORE.contacts;
export function waLink(contact:Contact,message?:string){return `https://wa.me/${STORE.contacts[contact].phone}${message?"?text="+encodeURIComponent(message):""}`}
