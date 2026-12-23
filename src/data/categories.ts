export type Category = {
  slug: string;
  name: string;
  /** Nombre exacto del archivo en public/assets/categorias (sin .webp) */
  file: string;
  /** Carpeta dentro de public/assets/productos */
  folder: string;
  blurb: string;
};

export const CATEGORIES: Category[] = [
  { slug: "laptops", name: "Laptops", file: "Laptops", folder: "laptops", blurb: "Potencia para trabajar, estudiar y crear." },
  { slug: "iphone", name: "iPhone", file: "iPhone", folder: "iphone", blurb: "Encuentra el iPhone que va contigo." },
  { slug: "tablets", name: "Tablets", file: "Tablets", folder: "tablets", blurb: "Pantallas grandes para todo lo que haces." },
  { slug: "apple-watch", name: "Apple Watch", file: "Apple-Watch", folder: "apple-watch", blurb: "Tu salud y tu día, en la muñeca." },
  { slug: "airpods", name: "AirPods", file: "AirPods", folder: "airpods", blurb: "Sonido que se queda contigo." },
  { slug: "accesorios", name: "Accesorios", file: "Accesorios", folder: "accesorios", blurb: "Cargadores, fundas y todo para tu equipo." },
  { slug: "samsung", name: "Samsung", file: "Samsung", folder: "samsung", blurb: "Galaxy para quien quiere más." },
];

export const categoryBySlug = (slug: string) =>
  CATEGORIES.find((c) => c.slug === slug);

export const categoryImage = (c: Category) => `/assets/categorias/${c.file}.webp`;
