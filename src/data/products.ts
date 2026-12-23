import { CATEGORIES, categoryBySlug } from "./categories";

export type Variant = { label: string };

export type Product = {
  slug: string;
  name: string;
  category: string;
  series: string;
  tagline: string;
  description: string;
  colors: string[];
  variants: Variant[];
  specs: [string, string][];
};



// Referencias de modelos y configuraciones; nunca representan inventario confirmado.
export const PRODUCTS: Product[] = [
  // iPhone
  {
    slug: "iphone-17-pro-max",
    name: "iPhone 17 Pro Max",
    category: "iphone",
    series: "iPhone 17",
    tagline: "Rendimiento avanzado y un sistema de cámaras versátil.",
    description: "Pantalla ProMotion enorme, chip de última generación y un sistema de cámaras para fotos y video de nivel profesional.",
    colors: ["Titanio natural", "Titanio azul", "Titanio negro"],
    variants: [
      { label: "256 GB" },
      { label: "512 GB" },
      { label: "1 TB" },
    ],
    specs: [["Pantalla", "6.9” Super Retina XDR ProMotion"], ["Cámara", "Triple 48 MP"], ["Conectividad", "5G, Wi‑Fi 7"]],
  },
  {
    slug: "iphone-17-pro",
    name: "iPhone 17 Pro",
    category: "iphone",
    series: "iPhone 17",
    tagline: "Pro en todo, en un tamaño cómodo.",
    description: "Todo lo Pro en un formato más compacto: rendimiento, cámara y batería para todo el día.",
    colors: ["Titanio natural", "Titanio azul", "Titanio negro"],
    variants: [
      { label: "256 GB" },
      { label: "512 GB" },
    ],
    specs: [["Pantalla", "6.3” Super Retina XDR ProMotion"], ["Cámara", "Triple 48 MP"], ["Conectividad", "5G, Wi‑Fi 7"]],
  },
  {
    slug: "iphone-17",
    name: "iPhone 17",
    category: "iphone",
    series: "iPhone 17",
    tagline: "Todo lo que necesitas, muy bien hecho.",
    description: "Pantalla brillante, cámara doble y un chip rapidísimo para el día a día.",
    colors: ["Negro", "Blanco", "Azul", "Verde"],
    variants: [
      { label: "128 GB" },
      { label: "256 GB" },
    ],
    specs: [["Pantalla", "6.1” Super Retina XDR"], ["Cámara", "Doble 48 MP"], ["Conectividad", "5G, Wi‑Fi 7"]],
  },
  {
    slug: "iphone-16-pro",
    name: "iPhone 16 Pro",
    category: "iphone",
    series: "iPhone 16",
    tagline: "Pro a un mejor precio.",
    description: "Cámara profesional, pantalla ProMotion y gran rendimiento a un precio más accesible.",
    colors: ["Titanio natural", "Titanio negro", "Titanio desierto"],
    variants: [
      { label: "128 GB" },
      { label: "256 GB" },
    ],
    specs: [["Pantalla", "6.3” Super Retina XDR ProMotion"], ["Cámara", "Triple 48 MP"], ["Conectividad", "5G, Wi‑Fi 7"]],
  },
  {
    slug: "iphone-16",
    name: "iPhone 16",
    category: "iphone",
    series: "iPhone 16",
    tagline: "Un clásico que nunca falla.",
    description: "Rápido, con muy buena cámara y batería para todo el día.",
    colors: ["Negro", "Blanco", "Rosa", "Verde azulado"],
    variants: [
      { label: "128 GB" },
      { label: "256 GB" },
    ],
    specs: [["Pantalla", "6.1” Super Retina XDR"], ["Cámara", "Doble 48 MP"], ["Conectividad", "5G, Wi‑Fi 7"]],
  },
  {
    slug: "iphone-15",
    name: "iPhone 15",
    category: "iphone",
    series: "iPhone 15",
    tagline: "Buen iPhone, mejor precio.",
    description: "Dynamic Island, USB‑C y una cámara de 48 MP para fotos con mucho detalle.",
    colors: ["Negro", "Azul", "Rosa"],
    variants: [
      { label: "128 GB" },
      { label: "256 GB" },
    ],
    specs: [["Pantalla", "6.1” Super Retina XDR"], ["Cámara", "Doble 48 MP"], ["Conectividad", "5G, USB‑C"]],
  },

  // Laptops
  {
    slug: "macbook-air-13-m4",
    name: "MacBook Air 13”",
    category: "laptops",
    series: "MacBook Air",
    tagline: "Ligera, silenciosa y rápida.",
    description: "Chip Apple M4, hasta 18 horas de batería y un cuerpo que pesa menos de 1.3 kg.",
    colors: ["Medianoche", "Luz estelar", "Cielo", "Plata"],
    variants: [
      { label: "M4 · 16 GB · 256 GB" },
      { label: "M4 · 16 GB · 512 GB" },
    ],
    specs: [["Chip", "Apple M4"], ["Pantalla", "13.6” Liquid Retina"], ["Batería", "Hasta 18 h"]],
  },
  {
    slug: "macbook-air-15-m4",
    name: "MacBook Air 15”",
    category: "laptops",
    series: "MacBook Air",
    tagline: "Más pantalla, el mismo peso pluma.",
    description: "El Air con pantalla de 15 pulgadas y un sonido sorprendente para su tamaño.",
    colors: ["Medianoche", "Luz estelar", "Cielo", "Plata"],
    variants: [
      { label: "M4 · 16 GB · 256 GB" },
      { label: "M4 · 16 GB · 512 GB" },
    ],
    specs: [["Chip", "Apple M4"], ["Pantalla", "15.3” Liquid Retina"], ["Batería", "Hasta 18 h"]],
  },
  {
    slug: "macbook-pro-14-m4",
    name: "MacBook Pro 14”",
    category: "laptops",
    series: "MacBook Pro",
    tagline: "Para quien trabaja en serio.",
    description: "Pantalla Liquid Retina XDR, puertos completos y rendimiento sostenido para tus proyectos más pesados.",
    colors: ["Negro espacial", "Plata"],
    variants: [
      { label: "M4 · 16 GB · 512 GB" },
      { label: "M4 Pro · 24 GB · 512 GB" },
    ],
    specs: [["Chip", "Apple M4 / M4 Pro"], ["Pantalla", "14.2” Liquid Retina XDR"], ["Puertos", "Thunderbolt, HDMI, SD"]],
  },

  // Tablets
  {
    slug: "ipad-air-m3",
    name: "iPad Air",
    category: "tablets",
    series: "iPad Air",
    tagline: "Ligero, rápido y versátil.",
    description: "Chip M3, pantalla Liquid Retina y compatibilidad con Apple Pencil Pro.",
    colors: ["Azul", "Morado", "Luz estelar", "Gris espacial"],
    variants: [
      { label: "11” · 128 GB" },
      { label: "11” · 256 GB" },
    ],
    specs: [["Chip", "Apple M3"], ["Pantalla", "11” Liquid Retina"], ["Conectividad", "Wi‑Fi 6E"]],
  },
  {
    slug: "ipad-11",
    name: "iPad 11”",
    category: "tablets",
    series: "iPad",
    tagline: "El iPad para todos.",
    description: "Ideal para clases, series y tareas del día a día, con batería de todo el día.",
    colors: ["Azul", "Rosa", "Amarillo", "Plata"],
    variants: [
      { label: "128 GB" },
      { label: "256 GB" },
    ],
    specs: [["Chip", "A16"], ["Pantalla", "11” Liquid Retina"], ["Conectividad", "Wi‑Fi 6"]],
  },
  {
    slug: "ipad-pro-11-m5",
    name: "iPad Pro 11”",
    category: "tablets",
    series: "iPad Pro",
    tagline: "El más poderoso de todos.",
    description: "Pantalla OLED, ultradelgado y con potencia de sobra para video, diseño y música.",
    colors: ["Negro espacial", "Plata"],
    variants: [
      { label: "256 GB" },
      { label: "512 GB" },
    ],
    specs: [["Pantalla", "11” Ultra Retina XDR"], ["Grosor", "5.3 mm"], ["Conectividad", "Wi‑Fi 7"]],
  },

  // Apple Watch
  {
    slug: "apple-watch-series-11",
    name: "Apple Watch Series 11",
    category: "apple-watch",
    series: "Series",
    tagline: "Tu salud, siempre a la vista.",
    description: "Seguimiento de actividad, sueño y salud cardíaca con una pantalla grande y brillante.",
    colors: ["Negro azabache", "Plata", "Rosa dorado"],
    variants: [
      { label: "42 mm GPS" },
      { label: "46 mm GPS" },
    ],
    specs: [["Pantalla", "Siempre activa"], ["Resistencia", "Agua hasta 50 m"], ["Sensores", "ECG, oxígeno en sangre"]],
  },
  {
    slug: "apple-watch-se-3",
    name: "Apple Watch SE",
    category: "apple-watch",
    series: "SE",
    tagline: "Lo esencial, a un buen precio.",
    description: "Lo que más usas de un Apple Watch, en una versión muy accesible.",
    colors: ["Medianoche", "Luz estelar"],
    variants: [
      { label: "40 mm GPS" },
      { label: "44 mm GPS" },
    ],
    specs: [["Pantalla", "Retina"], ["Resistencia", "Agua hasta 50 m"], ["Sensores", "Ritmo cardíaco"]],
  },
  {
    slug: "apple-watch-ultra-3",
    name: "Apple Watch Ultra",
    category: "apple-watch",
    series: "Ultra",
    tagline: "Hecho para ir más lejos.",
    description: "Titanio, batería extendida y GPS de doble frecuencia para aventuras de verdad.",
    colors: ["Titanio natural", "Titanio negro"],
    variants: [{ label: "49 mm GPS + Celular" }],
    specs: [["Caja", "Titanio 49 mm"], ["Batería", "Hasta 36 h"], ["GPS", "Doble frecuencia"]],
  },

  // AirPods
  {
    slug: "airpods-pro-3",
    name: "AirPods Pro",
    category: "airpods",
    series: "AirPods Pro",
    tagline: "Cancelación de ruido de otro nivel.",
    description: "Cancelación activa de ruido, audio espacial y un ajuste cómodo para todo el día.",
    colors: ["Blanco"],
    variants: [{ label: "Estuche MagSafe (USB‑C)" }],
    specs: [["Ruido", "Cancelación activa"], ["Audio", "Espacial personalizado"], ["Carga", "MagSafe / USB‑C"]],
  },
  {
    slug: "airpods-4",
    name: "AirPods 4",
    category: "airpods",
    series: "AirPods",
    tagline: "El nuevo diseño, más cómodo.",
    description: "Un diseño nuevo que se adapta mejor a tu oído y un sonido más claro.",
    colors: ["Blanco"],
    variants: [
      { label: "Sin cancelación de ruido" },
      { label: "Con cancelación de ruido" },
    ],
    specs: [["Audio", "Espacial personalizado"], ["Carga", "USB‑C"], ["Resistencia", "IP54"]],
  },
  {
    slug: "airpods-max",
    name: "AirPods Max",
    category: "airpods",
    series: "AirPods Max",
    tagline: "Sonido de estudio, sobre tus oídos.",
    description: "Audífonos de diadema con cancelación activa de ruido y audio de alta fidelidad.",
    colors: ["Medianoche", "Azul", "Rosa", "Plata"],
    variants: [{ label: "USB‑C" }],
    specs: [["Ruido", "Cancelación activa"], ["Batería", "Hasta 20 h"], ["Carga", "USB‑C"]],
  },

  // Samsung
  {
    slug: "galaxy-s25-ultra",
    name: "Galaxy S25 Ultra",
    category: "samsung",
    series: "Galaxy S25",
    tagline: "Lo máximo de Galaxy.",
    description: "Pantalla de 6.9”, S Pen integrado y una cámara de 200 MP.",
    colors: ["Titanio gris", "Titanio negro", "Titanio azul"],
    variants: [
      { label: "256 GB" },
      { label: "512 GB" },
    ],
    specs: [["Pantalla", "6.9” Dynamic AMOLED 2X"], ["Cámara", "Principal 200 MP"], ["S Pen", "Integrado"]],
  },
  {
    slug: "galaxy-s25",
    name: "Galaxy S25",
    category: "samsung",
    series: "Galaxy S25",
    tagline: "Compacto, rápido y con IA.",
    description: "Un Galaxy compacto con un rendimiento excelente y funciones de IA incluidas.",
    colors: ["Azul hielo", "Menta", "Negro"],
    variants: [
      { label: "128 GB" },
      { label: "256 GB" },
    ],
    specs: [["Pantalla", "6.2” Dynamic AMOLED 2X"], ["Cámara", "Triple 50 MP"], ["Carga", "Rápida 25 W"]],
  },
  {
    slug: "galaxy-a56",
    name: "Galaxy A56",
    category: "samsung",
    series: "Galaxy A",
    tagline: "Mucho Galaxy por poco.",
    description: "Pantalla fluida, buena cámara y batería para el día entero.",
    colors: ["Gris", "Lavanda", "Aqua"],
    variants: [
      { label: "128 GB" },
      { label: "256 GB" },
    ],
    specs: [["Pantalla", "6.7” Super AMOLED"], ["Cámara", "Triple 50 MP"], ["Batería", "5000 mAh"]],
  },

  // Accesorios
  {
    slug: "cargador-usb-c-20w",
    name: "Cargador USB‑C 20 W",
    category: "accesorios",
    series: "Cargadores",
    tagline: "Carga rápida y segura.",
    description: "Adaptador de corriente USB‑C compacto para iPhone, iPad y más.",
    colors: ["Blanco"],
    variants: [{ label: "20 W" }],
    specs: [["Potencia", "20 W"], ["Puerto", "USB‑C"], ["Compatible", "iPhone, iPad, Android"]],
  },
  {
    slug: "cable-usb-c-1m",
    name: "Cable USB‑C a USB‑C",
    category: "accesorios",
    series: "Cables",
    tagline: "Resistente y de buena carga.",
    description: "Cable trenzado de 1 metro para carga rápida y transferencia de datos.",
    colors: ["Blanco", "Negro"],
    variants: [{ label: "1 m" }],
    specs: [["Largo", "1 m"], ["Conectores", "USB‑C / USB‑C"], ["Carga", "Hasta 60 W"]],
  },
  {
    slug: "funda-magsafe-iphone",
    name: "Funda MagSafe para iPhone",
    category: "accesorios",
    series: "Fundas",
    tagline: "Protege sin cargar peso.",
    description: "Funda con imanes compatible con MagSafe, disponible para varios modelos.",
    colors: ["Negro", "Azul", "Transparente"],
    variants: [{ label: "Elige tu modelo por WhatsApp" }],
    specs: [["Compatibilidad", "MagSafe"], ["Material", "Silicón / policarbonato"], ["Modelos", "iPhone 13 a 17"]],
  },
  {
    slug: "apple-pencil-pro",
    name: "Apple Pencil Pro",
    category: "accesorios",
    series: "Apple Pencil",
    tagline: "Dibuja, escribe y anota con precisión.",
    description: "Sensibilidad a la presión, apretón y carga inalámbrica en el iPad.",
    colors: ["Blanco"],
    variants: [{ label: "Pro" }],
    specs: [["Compatible", "iPad Air M2+, iPad Pro M4+"], ["Carga", "Magnética"], ["Funciones", "Apretón, giro"]],
  },
];

export const productBySlug = (slug: string) =>
  PRODUCTS.find((p) => p.slug === slug);

export const productsByCategory = (slug: string) =>
  PRODUCTS.filter((p) => p.category === slug);

export const productImage = (p: Product) => {
  const cat = categoryBySlug(p.category);
  return ["samsung", "accesorios"].includes(p.category) ? (cat ? `/assets/categorias/${cat.file}.webp` : "") : `/assets/productos/${cat?.folder ?? p.category}/${p.slug}.webp`;
};

export const SERIES_BY_CATEGORY = (slug: string) =>
  Array.from(new Set(productsByCategory(slug).map((p) => p.series)));

export { CATEGORIES };
