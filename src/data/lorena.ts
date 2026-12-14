export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface BrandItem {
  id: string;
  name: string;
  category: string;
  file: string;
  marqueeHeight: number;
}

export interface WhatIDoItem {
  id: string;
  title: string;
  image: string;
  description: string;
  objectPosition?: string;
}

export interface PortfolioPhoto {
  id: number;
  src: string;
  label: string;
  category: "Belleza" | "Moda" | "Editorial" | "B&N";
}

export const NAV_ITEMS: NavItem[] = [
  { id: "inicio", label: "Inicio", href: "#inicio" },
  { id: "quien-soy", label: "Quién soy", href: "#quien-soy" },
  { id: "que-hago", label: "Qué hago", href: "#que-hago" },
  { id: "medidas", label: "Medidas", href: "#medidas" },
  { id: "metricas", label: "Métricas", href: "#metricas" },
  { id: "precios", label: "Precios", href: "#precios" },
  { id: "marcas", label: "Marcas", href: "#marcas" },
  { id: "contacto", label: "Contacto", href: "#contacto" },
];

export const CONTACT = {
  name: "Lorena Dávila",
  role: "Modelo y Creadora de Contenido",
  tagline: "Belleza · Moda · Lifestyle",
  year: "Media Kit 2027",
  whatsappDisplay: "+57 315 055 3108",
  whatsappRaw: "573150553108",
  email: "mdavilasutherland@gmail.com",
  instagramHandle: "@lorenadavilaaaa",
  instagramUrl: "https://www.instagram.com/lorenadavilaaaa/",
  tiktokHandle: "@marialorenadavila",
  tiktokUrl: "https://www.tiktok.com/@marialorenadavila",
  whatsappUrl: (message: string) =>
    `https://wa.me/573150553108?text=${encodeURIComponent(message)}`,
  mailtoUrl: (subject: string, body: string) =>
    `mailto:mdavilasutherland@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
};

export const ABOUT_SEGMENTS: { text: string; bold?: boolean }[] = [
  { text: "Soy Lorena Dávila:", bold: true },
  { text: " soñadora, resiliente y apasionada por la belleza y el empoderamiento femenino. " },
  { text: "Estudio Psicología y estoy a un año de culminar mi carrera.", bold: true },
  { text: " Creo contenido sobre maquillaje, cuidado del cabello, moda y estilo de vida, " },
  { text: "compartiendo consejos que buscan inspirar y dar seguridad a mi comunidad.", bold: true },
];

export const WHAT_I_DO: WhatIDoItem[] = [
  {
    id: "belleza",
    title: "BELLEZA Y GRWM",
    image: "assets/qh_belleza.jpg",
    objectPosition: "50% 18%",
    description:
      "Tutoriales cercanos, reseñas de maquillaje y rutinas GRWM que destacan textura, acabado y resultados reales.",
  },
  {
    id: "cabello",
    title: "CUIDADO DEL CABELLO",
    image: "assets/qh_cabello.jpg",
    objectPosition: "50% 18%",
    description:
      "Rutinas capilares, tratamientos y tips prácticos que muestran brillo, movimiento y salud real frente a cámara.",
  },
  {
    id: "moda",
    title: "MODA Y OUTFITS",
    image: "assets/qh_moda.jpg",
    objectPosition: "50% 15%",
    description:
      "Estilismo versátil, looks editoriales y combinaciones cotidianas que proyectan elegancia y deseo de compra.",
  },
  {
    id: "lifestyle",
    title: "LIFESTYLE Y VLOGS",
    image: "assets/qh_lifestyle.jpg",
    objectPosition: "50% 28%",
    description:
      "Historias auténticas, bienestar y experiencias diarias que integran tu marca con naturalidad y cercanía.",
  },
];

export const MEASUREMENTS = [
  { label: "CALZADO", value: "38" },
  { label: "TOP", value: "S/XS" },
  { label: "JEAN", value: "6/34" },
] as const;

export const METRICS = {
  instagram: {
    handle: "@lorenadavilaaaa",
    followersValue: 11.2,
    followersSuffix: "K",
    followersExact: "11,206",
    growthLabel: "+338 nuevos · +1.2% crecimiento orgánico",
    topViewsValue: 1.1,
    topViewsSuffix: "M+",
    topViewsExact: "1,109,246 reproducciones (30 días)",
    uniqueViewers: "403K espectadores únicos (+12.9%)",
    followersReachBoost: "+47.2% visualizaciones de comunidad",
  },
  tiktok: {
    handle: "@marialorenadavila",
    followersValue: 19.4,
    followersSuffix: "K",
    likesValue: 2.7,
    likesSuffix: "M",
  },
  gender: [
    { label: "Mujeres", pct: 72.6 },
    { label: "Hombres", pct: 27.4 },
  ],
  ages: [
    { label: "25 – 34 años", pct: 39.6 },
    { label: "35 – 44 años", pct: 24.3 },
    { label: "18 – 24 años", pct: 18.2 },
    { label: "45 – 54 años", pct: 11.1 },
  ],
  countries: [
    { label: "Venezuela", pct: 41.9 },
    { label: "Colombia", pct: 11.7 },
    { label: "México", pct: 9.5 },
    { label: "Estados Unidos", pct: 8.7 },
    { label: "España", pct: 5.9 },
  ],
  formats: [
    { label: "Reels", value: 547, suffix: "K", pct: 100 },
    { label: "Historias", value: 389, suffix: "K", pct: 71 },
    { label: "Publicaciones", value: 173, suffix: "K", pct: 32 },
  ],
  languagePct: 94.8,
};

/** 24 marcas únicas (0 duplicados) que han trabajado con Lorena Dávila */
export const BRANDS: BrandItem[] = [
  { id: "maybelline", name: "Maybelline New York", category: "Belleza", file: "maybelline.png", marqueeHeight: 24 },
  { id: "loreal", name: "L'Oréal Paris", category: "Belleza & Cabello", file: "loreal.png", marqueeHeight: 24 },
  { id: "garnier", name: "Garnier", category: "Cuidado Capilar", file: "garnier.svg", marqueeHeight: 28 },
  { id: "alfaparf", name: "Alfaparf Milano", category: "Cuidado Capilar", file: "alfaparf.png", marqueeHeight: 28 },
  { id: "la-roche-posay", name: "La Roche-Posay", category: "Skincare", file: "la_roche_posay.png", marqueeHeight: 34 },
  { id: "mac", name: "M·A·C Cosmetics", category: "Belleza", file: "mac.png", marqueeHeight: 22 },
  { id: "bath-body", name: "Bath & Body Works", category: "Fragancias & Lifestyle", file: "bath_and_body_works.svg", marqueeHeight: 34 },
  { id: "hair-gen", name: "The Hair Generation", category: "Cuidado Capilar", file: "the_hair_generation.png", marqueeHeight: 28 },
  { id: "everyday-love", name: "Everyday Love", category: "Moda & Belleza", file: "everyday_love.png", marqueeHeight: 24 },
  { id: "sole-di-mare", name: "Sole di Mare", category: "Moda & Resort", file: "sole_di_mare.png", marqueeHeight: 24 },
  { id: "floripondia", name: "Floripondia", category: "Moda & Accesorios", file: "floripondia.png", marqueeHeight: 38 },
  { id: "pantaletas-costal", name: "Pantaletas de Costal", category: "Moda Local", file: "pantaletas_costal.png", marqueeHeight: 42 },
  { id: "max-glow", name: "Max Glow", category: "Belleza", file: "max_glow.svg", marqueeHeight: 30 },
  { id: "salome", name: "Salomé", category: "Belleza & Skincare", file: "salome.svg", marqueeHeight: 30 },
  { id: "anyeluz", name: "Anyeluz Colombia", category: "Cuidado Capilar", file: "anyeluz.svg", marqueeHeight: 30 },
  { id: "milagros", name: "Milagros Colombia", category: "Cuidado Capilar", file: "milagros.svg", marqueeHeight: 30 },
  { id: "cow-wear", name: "Cow Wear Co.", category: "Moda", file: "cow_wear.svg", marqueeHeight: 30 },
  { id: "hero-sport", name: "Hero Sport", category: "Activewear", file: "hero_sport.svg", marqueeHeight: 30 },
  { id: "olga-rodriguez", name: "Olga Rodríguez Shop", category: "Moda", file: "olga_rodriguez.svg", marqueeHeight: 30 },
  { id: "pasarela-atelier", name: "Pasarela Atelier", category: "Alta Moda", file: "pasarela_atelier.svg", marqueeHeight: 30 },
  { id: "somos-nur", name: "Somos Nur", category: "Lifestyle & Bienestar", file: "somos_nur.svg", marqueeHeight: 30 },
  { id: "pix-estudio", name: "Pix Estudio VE", category: "Producción", file: "pix_estudio.svg", marqueeHeight: 30 },
  { id: "watch-time", name: "Watch Time Colombia", category: "Accesorios", file: "watch_time.svg", marqueeHeight: 30 },
  { id: "caracas-dog", name: "Caracas Dog", category: "Lifestyle", file: "caracas_dog.svg", marqueeHeight: 30 },
];

/** 19 fotografías editoriales inéditas y curadas (sin repetir con Qué Hago) para el Collage de Portafolio */
export const PORTFOLIO_PHOTOS: PortfolioPhoto[] = [
  { id: 2, src: "assets/portfolio/p02.jpg", label: "Editorial Blush", category: "Belleza" },
  { id: 4, src: "assets/portfolio/p04.jpg", label: "Beauty Close-Up", category: "Belleza" },
  { id: 3, src: "assets/portfolio/p03.jpg", label: "Denim Editorial", category: "Moda" },
  { id: 5, src: "assets/portfolio/p05.jpg", label: "Noche & Glam", category: "Editorial" },
  { id: 7, src: "assets/portfolio/p07.jpg", label: "Editorial Monocromo", category: "B&N" },
  { id: 10, src: "assets/portfolio/p10.jpg", label: "Lookbook Crema", category: "Moda" },
  { id: 8, src: "assets/portfolio/p08.jpg", label: "Studio Silhouette", category: "B&N" },
  { id: 15, src: "assets/portfolio/p15.jpg", label: "Skincare & Makeup", category: "Belleza" },
  { id: 9, src: "assets/portfolio/p09.jpg", label: "Moda Urbana", category: "Moda" },
  { id: 11, src: "assets/portfolio/p11.jpg", label: "Evening Editorial", category: "Editorial" },
  { id: 12, src: "assets/portfolio/p12.jpg", label: "Campaña Rosa", category: "Moda" },
  { id: 13, src: "assets/portfolio/p13.jpg", label: "Sonrisa & Lifestyle", category: "Editorial" },
  { id: 14, src: "assets/portfolio/p14.jpg", label: "Retrato Estudio B&N", category: "B&N" },
  { id: 16, src: "assets/portfolio/p16.jpg", label: "Editorial Crema", category: "Moda" },
  { id: 17, src: "assets/portfolio/p17.jpg", label: "Actitud Denim", category: "Moda" },
  { id: 18, src: "assets/portfolio/p18.jpg", label: "Estilo Atemporal", category: "Editorial" },
  { id: 20, src: "assets/portfolio/p20.jpg", label: "Estudio Clásico", category: "Editorial" },
  { id: 21, src: "assets/portfolio/p21.jpg", label: "Retrato Editorial", category: "Belleza" },
  { id: 22, src: "assets/portfolio/p22.jpg", label: "B&N Lookbook", category: "B&N" },
];
