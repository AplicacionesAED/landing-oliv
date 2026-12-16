import { useEffect } from "react";
import { HubSpotForm } from "../components/HubSpotForm";
import icoPin36 from "@/assets/iconos/v6.svg";
import icoVideo from "@/assets/iconos/v7.svg";
import icoFlecha20 from "@/assets/iconos/v8.svg";
import icoChat from "@/assets/iconos/v9.svg";
import icoPin18 from "@/assets/iconos/v10.svg";
import icoEscudo from "@/assets/iconos/v11.svg";
import icoReloj from "@/assets/iconos/v12.svg";
import icoCasa from "@/assets/iconos/v13.svg";
import icoLlave from "@/assets/iconos/v14.svg";
import icoCandado from "@/assets/iconos/v15.svg";
import icoFlecha18 from "@/assets/iconos/v16.svg";
import "./Home.css";

// Maquetada desde el Figma "pagina web oliv 2" (frame de 1440 px, contenido de 1200 px).
const COTIZAR = "#cotizar";

// Campo oculto del formulario de HubSpot con el interés elegido en el hero (VIVE / INVIERTE).
// Formato del API de formularios v4: "<objectTypeId>/<propiedad>"; 0-1 = contacto.
const CAMPO_INTERES = "0-1/interes_oliv";

type FormularioHubSpot = { setFieldValue: (campo: string, valor: string) => void };
declare global {
  interface Window {
    HubSpotFormsV4?: { getForms: () => FormularioHubSpot[]; getFormFromEvent: (e: Event) => FormularioHubSpot };
  }
}

// Si el formulario aún no cargó cuando la persona elige, el valor se aplica en cuanto esté listo.
let interesElegido: string | null = null;

const elegirInteres = (valor: "VIVE" | "INVIERTE") => {
  interesElegido = valor;
  window.HubSpotFormsV4?.getForms().forEach((f) => f.setFieldValue(CAMPO_INTERES, valor));
};
const contenedor = "mx-auto w-full max-w-[1440px] px-6 md:px-12 xl:px-[120px]";

/** Imagen recortada igual que en el Figma: posición y tamaño relativos a su caja. */
const Recorte = ({ src, style }: { src: string; style: React.CSSProperties }) => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    <img src={src} alt="" loading="lazy" className="absolute max-w-none" style={style} />
  </div>
);

const Logo = ({ claro }: { claro?: boolean }) => (
  <div className="flex flex-col items-center">
    <p
      className={`serif font-medium tracking-[4px] ${claro ? "text-[36px] leading-[36px]" : "text-[34px] leading-[34px]"}`}
      aria-label="OLIV Cartagena"
    >
      <span className={claro ? "text-[#c2c05a]" : "text-[#8e8c1e]"}>O</span>
      <span className={claro ? "text-[var(--crema)]" : "text-[var(--verde)]"}>LIV</span>
    </p>
    <p
      className={`pl-[6px] pt-[3px] ${claro ? "text-[9px] leading-[9px] tracking-[6px] text-[var(--crema)]" : "text-[8.5px] leading-[8.5px] tracking-[5.6px] text-[var(--verde)]"}`}
    >
      CARTAGENA
    </p>
  </div>
);

const BotonOro = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <a
    href={COTIZAR}
    className={`inline-flex h-[52px] shrink-0 items-center justify-center gap-2 rounded-[4px] bg-[var(--oro)] px-[28px] text-[16px] font-semibold text-[var(--verde)] transition hover:brightness-105 ${className}`}
  >
    {children}
  </a>
);

const razones = [
  {
    titulo: "Más espacio para ti y tu familia",
    texto: "La baja densidad no es un detalle técnico: es más aire, más disfrute y más calma cada día.",
    img: <Recorte src="/home/hero-aereo.webp" style={{ height: "100%", left: "-4.51%", top: 0, width: "109.03%" }} />,
    chips: ["7 hectáreas", "9 torres", "432 apartamentos"],
  },
  {
    titulo: "Un bosque que vuelve a crecer",
    texto:
      "El bosque seco tropical casi desaparece de la región. La Dra. Sofía Lissbrant (PhD, Purdue), exjefa de proyectos del Jardín Botánico de Cartagena, diseñó su restauración en OLIV con especies nativas como el Sangregado y el Ébano.",
    img: <Recorte src="/home/bosque-flores.webp" style={{ height: "238.75%", left: 0, top: "-69.38%", width: "100%" }} />,
  },
  {
    titulo: "Tu dinero, en Alianza Fiduciaria",
    texto: "Los aportes de tu cuota inicial se consignan en Alianza Fiduciaria. Construyen AED Constructores y J&S Constructora.",
    img: <Recorte src="/home/porteria.webp" style={{ height: "127.28%", left: 0, top: "-20.64%", width: "100%" }} />,
  },
];

type Tipologia = {
  torre: string;
  tipo: string;
  alcobas: string;
  area: string;
  uso: string;
  precio: string;
  img: React.ReactNode;
};

const imgCocina = <Recorte src="/home/interior-cocina-comedor.webp" style={{ height: "130.22%", left: 0, top: "-16.62%", width: "100%" }} />;

const vivir: Tipologia[] = [
  { torre: "LIVA", tipo: "A", alcobas: "3 alcobas · 2 baños", area: "92,30 m²", uso: "Uso residencial", precio: "$817.000.000", img: imgCocina },
  {
    torre: "LIVA",
    tipo: "B",
    alcobas: "2 alcobas · 2 baños",
    area: "65,59 m²",
    uso: "Uso residencial",
    precio: "$580.644.000",
    img: <Recorte src="/home/interior-sala-comedor.webp" style={{ height: "195.33%", left: 0, top: "-57.2%", width: "100%" }} />,
  },
];

const invertir: Tipologia[] = [
  { torre: "SEIVA", tipo: "A", alcobas: "2 alcobas · 2 baños", area: "65,12 m²", uso: "Turístico habilitado", precio: "$530.000.000", img: imgCocina },
  {
    torre: "SEIVA",
    tipo: "B",
    alcobas: "1 alcoba · 1 baño",
    area: "41,7 m²",
    uso: "Turístico habilitado",
    precio: "$395.000.000",
    img: <Recorte src="/home/interior-seiva-b.webp" style={{ height: "110.4%", left: "-0.47%", top: "-10.4%", width: "100.47%" }} />,
  },
];

const dia = [
  { hora: "6:30 A. M.", texto: "Caminas entre jardines y árboles nativos.", src: "/home/dia-senderos.webp", style: { height: "105.07%", left: 0, top: "-2.54%", width: "100%" } },
  { hora: "10:00 A. M.", texto: "Yoga al aire libre, entre jardines.", src: "/home/dia-yoga.webp", style: { height: "105.07%", left: 0, top: "-2.54%", width: "100%" } },
  { hora: "4:00 P. M.", texto: "Tarde de piscina, sin salir de casa.", src: "/home/dia-piscina.webp", style: { height: "105.07%", left: 0, top: "-2.54%", width: "100%" } },
  { hora: "5:00 P. M.", texto: "Tus hijos jugando al aire libre, lejos de las pantallas.", src: "/home/dia-parque.webp", style: { height: "150.65%", left: 0, top: "-48.7%", width: "100%", objectFit: "cover" as const } },
  { hora: "5:30 P. M.", texto: "Un partido con amigos, cuando baja el sol.", src: "/home/dia-canchas.webp", style: { height: "165.87%", left: 0, top: "-61.09%", width: "110.17%", objectFit: "cover" as const } },
  { hora: "6:00 P. M.", texto: "Entrenas a tu ritmo, con vista a los árboles.", src: "/home/dia-gimnasio.webp", style: { height: "100%", left: "-69%", top: 0, width: "183.62%", objectFit: "cover" as const } },
];

const amenidades = ["Piscina", "Senderos", "Zona de yoga", "Canchas", "Gimnasio", "Parque infantil", "Zonas sociales"];

const cercanias: [string, string][] = [
  ["Estación de gasolina", "2 min"],
  ["Playas de manzanillo", "6 min"],
  ["Universidades y colegios", "5 min"],
  ["Hospital serena del mar", "7 min"],
  ["Aeropuerto", "9 min"],
  ["Centros comerciales", "5 min"],
  ["Restaurantes", "5 min"],
  ["Supermercado", "7 min"],
  ["Droguerías", "5 min"],
  ["Tiendas de mascotas", "5 min"],
  ["Centro Histórico", "15 min"],
];

const respaldo = [
  ["AED Constructores", "Construcción, comercialización y gerencia de proyectos en el Caribe colombiano."],
  ["J&S Constructora", "Socio constructor del proyecto. Líderes en la ciudad de Barranquilla"],
  ["Alianza Fiduciaria", "Administra los recursos de los compradores."],
  ["Dra. Sofía Lissbrant", "PhD, Purdue. Directora de Sostenibilidad de AED y diseñadora de la restauración del bosque."],
];

const OpcionHero = ({
  icono,
  fondoIcono,
  titulo,
  torre,
  colorTorre,
  precio,
  area,
  parqueaderoSubrayado,
  onClick,
}: {
  onClick: () => void;
  icono: string;
  fondoIcono: string;
  titulo: string;
  torre: string;
  colorTorre: string;
  precio: string;
  area: string;
  parqueaderoSubrayado?: boolean;
}) => (
  <a
    href={COTIZAR}
    onClick={onClick}
    className="flex flex-1 flex-col items-center gap-[4.3px] rounded-[10px] border border-[var(--borde-tipologia)] bg-white px-[12px] pb-[18px] pt-[22px] text-center transition hover:border-[var(--oro)]"
  >
    <span className="pb-[6px]">
      <span className={`flex size-[58px] items-center justify-center rounded-full ${fondoIcono}`}>
        <img src={icono} alt="" className="size-[28px]" />
      </span>
    </span>
    <span className="serif text-[27px] font-semibold leading-[28.35px]">{titulo}</span>
    <span className={`text-[10.5px] font-semibold tracking-[1.5px] ${colorTorre}`}>{torre}</span>
    <span className="pt-[6px] text-[14px] font-semibold">
      <span className="block">
        Desde <span className="underline">{precio}</span>
      </span>
      <span className={`block ${parqueaderoSubrayado ? "underline" : ""}`}>Con parqueadero incluido</span>
    </span>
    <span className="text-[12.5px] text-[var(--texto-suave)]">
      Área privada desde <span className="underline">{area}</span>
    </span>
  </a>
);

const TarjetaTipologia = ({ t, etiqueta, colorPunto, colorEtiqueta, alto = "" }: { t: Tipologia; etiqueta: string; colorPunto: string; colorEtiqueta: string; alto?: string }) => (
  <article className={`flex flex-1 flex-col overflow-hidden ${alto} rounded-[4px] border border-[var(--borde-tipologia)] bg-[var(--tarjeta)]`}>
    <div className="relative h-[300px] shrink-0 overflow-hidden">
      {t.img}
      <span className="absolute bottom-[14px] left-[14px] rounded-[2px] bg-[#1c2b1ac7] px-[10px] py-[5px] text-[11px] tracking-[0.4px] text-[var(--crema)]">
        Render interior de referencia
      </span>
    </div>
    <div className="flex flex-col gap-[14px] p-[28px]">
      <p className={`flex items-center gap-[6px] text-[11px] font-semibold tracking-[1.6px] ${colorEtiqueta}`}>
        <span className={`size-[8px] rounded-full ${colorPunto}`} />
        {etiqueta}
      </p>
      <h3 className="serif text-[32px] font-semibold leading-[32px]">
        {t.torre} · Tipo <span className="underline">{t.tipo}</span>
      </h3>
      <dl className="grid h-[92px] grid-cols-2 grid-rows-[40px_40px] gap-[12px]">
        <div className="flex flex-col gap-[2px]">
          <dt className="text-[12px] text-[var(--texto-suave)]">Alcobas y baños</dt>
          <dd className="text-[14px] font-medium">{t.alcobas}</dd>
        </div>
        <div className="flex flex-col gap-[2px]">
          <dt className="text-[12px] text-[var(--texto-suave)]">Área privada desde</dt>
          <dd className="text-[14px] font-medium underline">{t.area}</dd>
        </div>
        <div className="flex flex-col gap-[2px]">
          <dt className="text-[12px] text-[var(--texto-suave)]">Uso</dt>
          <dd className="text-[14px] font-medium">{t.uso}</dd>
        </div>
      </dl>
      <div className="flex items-baseline gap-[8px] whitespace-nowrap border-t border-[#eae2d3] pt-[14px]">
        <span className="text-[13px] text-[var(--texto-suave)]">Desde</span>
        <div>
          <p className="serif text-[28px] font-bold leading-[34px] underline sm:text-[34px]">{t.precio}</p>
          <p className="text-[13px] leading-[21px]">Con parqueadero incluido</p>
        </div>
      </div>
      <a
        href={COTIZAR}
        className="flex h-[48px] items-center justify-center rounded-[4px] border border-[var(--verde)] text-[15px] font-semibold transition hover:bg-[var(--verde)] hover:text-[var(--crema)]"
      >
        Cotizar este apartamento
      </a>
    </div>
  </article>
);

const BloqueTipologias = ({
  titulo,
  nota,
  items,
  etiqueta,
  colorPunto,
  colorEtiqueta,
  alto,
}: {
  alto?: string;
  titulo: string;
  nota: string;
  items: Tipologia[];
  etiqueta: string;
  colorPunto: string;
  colorEtiqueta: string;
}) => (
  <>
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="flex flex-col gap-[14px]">
        <p className="eyebrow">Tipologías</p>
        <h2 className="titulo-seccion">{titulo}</h2>
      </div>
      <p className="max-w-[380px] text-[14px] leading-[21px] text-[var(--texto-nota)] lg:pr-[50px]">{nota}</p>
    </div>
    <div className="flex flex-col gap-[24px] md:flex-row">
      {items.map((t) => (
        <TarjetaTipologia key={t.torre + t.tipo} t={t} etiqueta={etiqueta} colorPunto={colorPunto} colorEtiqueta={colorEtiqueta} alto={alto} />
      ))}
    </div>
  </>
);

function Home() {
  useEffect(() => {
    const alCargar = (e: Event) => {
      if (interesElegido) window.HubSpotFormsV4?.getFormFromEvent(e).setFieldValue(CAMPO_INTERES, interesElegido);
    };
    window.addEventListener("hs-form-event:on-ready", alCargar);
    return () => window.removeEventListener("hs-form-event:on-ready", alCargar);
  }, []);

  return (
    <div className="home-oliv min-h-screen">
      {/* 1 · Primer pantallazo con cotización por pasos */}
      <header className="relative overflow-hidden bg-[var(--verde)] text-[var(--crema)]">
        <Recorte src="/home/hero-aereo.webp" style={{ height: "100%", left: "-12.18%", top: 0, width: "124.37%", objectFit: "cover" }} />
        <div
          className="absolute inset-0"
          style={{ backgroundImage: "linear-gradient(90deg, rgba(28,43,26,0.9) 0%, rgba(28,43,26,0.66) 40%, rgba(28,43,26,0.2) 70%, rgba(28,43,26,0.12) 100%)" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-[200px] bg-gradient-to-b from-[#1c2b1a00] to-[#1c2b1a99]" />

        {/* Fondo a todo el ancho; el contenido se mantiene en el frame de 1440 px del Figma. */}
        <div className="relative mx-auto max-w-[1440px] min-[1360px]:h-[860px]">

        <div className="relative flex h-[96px] items-center justify-between px-6 md:px-12 xl:px-[120px]">
          <Logo claro />
          <a
            href={COTIZAR}
            className="flex h-[44px] items-center gap-[8px] rounded-full border border-[#f5f0e88c] px-[18px] text-[14px] font-medium transition hover:bg-white/10"
          >
            <img src={icoChat} alt="" className="size-[18px]" />
            Quiero Cotizar
          </a>
        </div>

        <div className="relative px-6 pb-10 md:px-12 lg:max-[1359px]:flex lg:max-[1359px]:items-start lg:max-[1359px]:justify-between lg:max-[1359px]:gap-10 xl:px-[120px] min-[1360px]:pb-0">
          <div className="max-w-[640px] pt-10 lg:max-[1359px]:pt-16 min-[1360px]:pt-[130px]">
            <p className="flex items-center gap-[10px] text-[13px] font-semibold uppercase tracking-[2px] text-[#e9d7a6]">
              <span className="size-[8px] rounded-full bg-[#a9bc52] shadow-[0_0_0_4px_#a9bc5247]" />
              En preventa
            </p>
            <h1 className="serif mt-[21px] text-[40px] font-semibold leading-[1.05] sm:text-[52px] md:text-[68px] md:leading-[66.64px] lg:max-[1359px]:text-[56px] lg:max-[1359px]:leading-[1.05] min-[1360px]:text-[68px] min-[1360px]:leading-[66.64px]">
              Apartamentos rodeados
              <br className="hidden md:block lg:max-[1359px]:hidden min-[1360px]:block" /> de bosque nativo en la
              <br className="hidden md:block lg:max-[1359px]:hidden min-[1360px]:block" /> Zona Norte de
              <br className="hidden md:block lg:max-[1359px]:hidden min-[1360px]:block" /> Cartagena
            </h1>
            <p className="serif mt-[23px] text-[24px] italic leading-[32.2px] text-[#e9d7a6] md:text-[28px]">
              Cartagena, con espacio para respirar.
            </p>
            <p className="mt-[21px] flex items-center gap-[8px] text-[16px] text-[#f5f0e8e6]">
              <img src={icoPin18} alt="" className="size-[18px]" />
              KM 12 Vía al Mar
            </p>
          </div>

          {/* Tarjeta de cotización */}
          <div className="mt-10 max-w-[470px] overflow-hidden rounded-[12px] lg:max-[1359px]:w-[440px] lg:shrink-0 bg-[var(--tarjeta)] text-[var(--verde)] shadow-[0_30px_70px_0_#00000052] min-[1360px]:absolute min-[1360px]:right-[120px] min-[1360px]:top-[64px] min-[1360px]:mt-0 min-[1360px]:w-[470px]">
            <div className="relative h-[5px] bg-[#e6dfd1]">
              <div className="absolute inset-y-0 left-0 right-[80%] bg-[var(--oro)]" />
            </div>
            <div className="flex flex-col px-[30px] pb-[5px] pt-[26px]">
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-[7px] text-[11.5px] font-semibold uppercase tracking-[1.6px] text-[var(--oro-eyebrow)]">
                  <img src={icoReloj} alt="" className="size-[15px]" />
                  Menos de 1 minuto
                </p>
                <p className="text-[13px] text-[var(--texto-suave)]">Paso 1 de 5</p>
              </div>
              <h2 className="serif mt-[13px] text-[34px] font-semibold leading-[35.7px]">
                Recibe tu cotización por
                <br />
                WhatsApp
              </h2>
              <p className="mt-[15px] text-[16px] font-semibold">Primero, ¿para qué lo buscas?</p>
              <div className="mt-[16px] flex flex-col gap-[14px] sm:flex-row">
                <OpcionHero onClick={() => elegirInteres("VIVE")} icono={icoCasa} fondoIcono="bg-[#f4ecec]" titulo="Para vivir" torre="LIVA" colorTorre="text-[var(--vino)]" precio="$580.000.000" area="65 m²" />
                <OpcionHero
                  onClick={() => elegirInteres("INVIERTE")}
                  icono={icoLlave}
                  fondoIcono="bg-[#eef0e2]"
                  titulo="Para invertir"
                  torre="SEIVA · USO TURÍSTICO"
                  colorTorre="text-[var(--verde)]"
                  precio="$395.000.000"
                  area="41,7 m²"
                  parqueaderoSubrayado
                />
              </div>
              <a href={COTIZAR} className="mx-auto mt-[6px] px-[8px] py-[4px] text-[14px] text-[var(--texto)] underline">
                Aún lo estoy decidiendo
              </a>
            </div>
            <p className="flex items-center gap-[9px] bg-[#f4efe6] px-[30px] py-[14px] text-[13px] text-[var(--texto)] min-[1360px]:whitespace-nowrap">
              <img src={icoCandado} alt="" className="size-[15px] shrink-0" />
              Sin compromiso. Incluye plan de pagos y Bono aplicado a tu inmueble.
            </p>
          </div>
        </div>

        <div className="relative flex flex-col gap-2 px-6 pb-6 md:px-12 min-[1360px]:absolute min-[1360px]:inset-x-0 min-[1360px]:bottom-[36px] min-[1360px]:flex-row min-[1360px]:items-center min-[1360px]:justify-between xl:px-[120px] min-[1360px]:pb-0">
          <p className="flex items-center gap-[8px] text-[13px] text-[#f5f0e8d9]">
            <img src={icoEscudo} alt="" className="size-[17px]" />
            Tus aportes se consignan en Alianza Fiduciaria · Construyen AED Constructores y J&amp;S Constructora
          </p>
          <p className="text-[11px] tracking-[0.6px] text-[#f5f0e8d9]">Render ilustrativo</p>
        </div>
        </div>
      </header>

      {/* 2 · Empatía + beneficios */}
      <section className={`${contenedor} flex flex-col gap-10 pb-[65px] pt-16 md:gap-[56px] md:pt-[104px]`}>
        <img src="/home/torres-bajas.webp" alt="Torres bajas separadas por naturaleza" className="aspect-[1417/792] w-full object-cover" />
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:gap-[96px]">
          <div className="flex flex-1 flex-col gap-[16px]">
            <p className="eyebrow">Por qué OLIV</p>
            <h2 className="titulo-seccion">
              Cartagena lo tiene todo.
              <br className="hidden lg:block" /> OLIV te da un espacio para
              <br className="hidden lg:block" /> vivirlo mejor.
            </h2>
            <p className="text-[17px] leading-[26.35px] text-[var(--texto)]">
              Playa, historia y ritmo, sí y ahora un lugar donde abres la ventana y ves verde.
            </p>
          </div>
          <p className="serif flex-1 text-[26px] italic leading-[1.2] md:text-[32px] md:leading-[38.4px]">
            Por eso en OLIV decidimos baja densidad, decidimos respetar la vegetación, decidimos crecer distinto.
          </p>
        </div>
        <div className="grid gap-[24px] md:grid-cols-2 lg:grid-cols-3">
          {razones.map((r) => (
            <article key={r.titulo} className="flex flex-col overflow-hidden rounded-[4px] border border-[var(--borde)] bg-[var(--tarjeta)] md:last:col-span-2 md:last:w-[calc(50%-12px)] md:last:justify-self-center lg:min-h-[480px] lg:last:col-span-1 lg:last:w-auto">
              <div className="relative h-[200px] shrink-0 overflow-hidden">{r.img}</div>
              <div className="flex flex-1 flex-col gap-[11px] px-[32px] pb-[32px] pt-[27px]">
                <h3 className="serif text-[30px] font-semibold leading-[32.4px]">{r.titulo}</h3>
                <p className="text-[15.5px] leading-[24px] text-[var(--texto)]">{r.texto}</p>
                {r.chips && (
                  <div className="mt-auto flex flex-wrap gap-[6px] pt-[23px]">
                    {r.chips.map((c) => (
                      <span key={c} className="rounded-full bg-[#f1ece1] px-[12px] py-[6px] text-[13px] font-medium">
                        {c}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3 · Tipologías */}
      <section className="bg-[var(--arena)] py-16 md:py-[96px]">
        <div className={`${contenedor} flex flex-col gap-[40px]`}>
          <BloqueTipologias
            titulo="Elige cómo quieres vivir OLIV"
            nota="Precios de referencia de la lista vigente. En tu cotización recibes todas las tipologías disponibles."
            items={vivir}
            etiqueta="PARA VIVIR"
            colorPunto="bg-[var(--vino)]"
            colorEtiqueta="text-[var(--vino)]"
          />
          <BloqueTipologias
            titulo="Elige cómo quieres invertir en OLIV"
            nota="Precios de referencia de la lista vigente. En tu cotización recibes todas las tipologías disponibles."
            items={invertir}
            etiqueta="PARA INVERTIR"
            colorPunto="bg-[var(--oliva)]"
            colorEtiqueta="text-[var(--verde)]"
            alto="md:min-h-[688px]"
          />
        </div>
      </section>

      {/* 4 · Un día en OLIV */}
      <section className="bg-[var(--verde)] pb-16 pt-16 text-[var(--crema)] md:pb-[96px] md:pt-[104px]">
        <div className={`${contenedor} flex flex-col gap-[40px]`}>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-[14px]">
              <p className="eyebrow !text-[var(--oro-claro)]">La vida en OLIV</p>
              <h2 className="serif text-[38px] font-semibold leading-[1.05] md:text-[52px] md:leading-[53px]">Un día en OLIV</h2>
              <p className="text-[17px] text-[#f5f0e8d1]">Así se siente vivir rodeado de bosque nativo.</p>
            </div>
            <BotonOro>
              Quiero mi cotización
              <img src={icoFlecha18} alt="" className="size-[18px]" />
            </BotonOro>
          </div>
          <div className="grid gap-x-[20px] gap-y-[40px] sm:grid-cols-2 lg:grid-cols-3">
            {dia.map((d) => (
              <figure key={d.hora} className="relative h-[460px] overflow-hidden rounded-[4px]">
                <Recorte src={d.src} style={d.style} />
                <div className="absolute inset-0 bg-gradient-to-b from-[#1c2b1a00] from-45% to-[#1c2b1aeb]" />
                <figcaption className="absolute inset-x-[20px] bottom-[20px] flex flex-col gap-[5px]">
                  <span className="text-[11px] font-semibold tracking-[1.5px] text-[var(--oro-claro)]">{d.hora}</span>
                  <span className="serif text-[24px] leading-[26.88px]">{d.texto}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="flex flex-wrap gap-[10px]">
            {amenidades.map((a) => (
              <span key={a} className="rounded-full border border-[#f5f0e866] px-[14px] py-[7px] text-[13.5px]">
                {a}
              </span>
            ))}
            <a href={COTIZAR} className="rounded-full border border-[#f5f0e866] px-[14px] py-[7px] text-[13.5px] underline">
              + amenidades
            </a>
          </div>
        </div>
      </section>

      {/* 5 · Ubicación */}
      <section className="mx-auto flex max-w-[1440px] flex-col gap-10 px-6 pb-16 pt-16 md:px-12 md:pb-[105px] md:pt-[104px] xl:flex-row xl:items-center xl:gap-[80px] xl:px-[60px]">
        <div className="flex h-auto w-full flex-col items-center justify-center gap-[10px] rounded-[4px] border border-dashed border-[#bdb29d] bg-[#ece8dc] p-4 xl:h-[525px] xl:w-[682px] xl:shrink-0 xl:p-0">
          <img src={icoPin36} alt="" className="size-[36px]" />
          <div className="relative aspect-[643/409] w-full max-w-[643px] overflow-hidden">
            <Recorte src="/home/mapa.webp" style={{ height: "104.14%", left: "-4.85%", top: "-2.07%", width: "109.7%" }} />
          </div>
          <p className="text-center text-[11px] uppercase tracking-[1.4px] text-[var(--texto-nota)]">Mapa de Google · KM 12 Vía al Mar</p>
        </div>
        <div className="flex flex-1 flex-col gap-[18px]">
          <p className="eyebrow">Ubicación</p>
          <h2 className="titulo-seccion">Cerca de todo lo que necesitas</h2>
          <p className="text-[16px] leading-[24px]">
            <span className="font-semibold">KM 12 Vía al Mar, Zona Norte de Cartagena de Indias</span>
            <span className="text-[var(--texto)]">,</span>
          </p>
          <ul className="border-b border-[var(--borde)]">
            {cercanias.map(([lugar, tiempo]) => (
              <li key={lugar} className="flex justify-between border-t border-[var(--borde)] py-[13px] text-[15px]">
                <span>{lugar}</span>
                <span className="font-semibold">{tiempo}</span>
              </li>
            ))}
          </ul>
          <p className="serif text-[24px] italic leading-[30px]">
            Y un entorno que no se repite: con la reserva natural de un arroyo que no se puede replicar.
          </p>
        </div>
      </section>

      {/* 6 · Forma de pago */}
      <section className="bg-[var(--arena)] py-16 md:py-[96px]">
        <div className={`${contenedor} flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-[80px]`}>
          <div className="flex flex-1 flex-col gap-[26px]">
            <div className="flex flex-col gap-[14px]">
              <p className="eyebrow">Forma de pago</p>
              <h2 className="titulo-seccion">
                Paga tu cuota inicial
                <br /> mientras construimos
              </h2>
            </div>
            <ol className="flex flex-col gap-[20px]">
              {[
                ["Separa tu apartamento", <>Con <span className="underline">$2’000.000</span>.</>],
                ["Completa el 30 % durante la obra", "En cuotas mensuales que se consignan en Alianza Fiduciaria."],
                ["Paga el 70 % contra entrega", "Con tu crédito hipotecario o con recursos propios."],
              ].map(([titulo, texto], i) => (
                <li key={i} className="flex gap-[16px]">
                  <span className="serif flex size-[40px] shrink-0 items-center justify-center rounded-full bg-[var(--verde)] text-[20px] font-semibold text-[var(--crema)]">
                    {i + 1}
                  </span>
                  <div className="flex flex-col gap-[2px]">
                    <p className="text-[17px] font-semibold">{titulo}</p>
                    <p className="text-[15px] leading-[21.75px] text-[var(--texto)]">{texto}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-1 flex-col gap-[18px]">
            <div className="flex flex-col gap-[14px] rounded-[4px] border border-[var(--borde-tipologia)] bg-[var(--tarjeta)] p-5 sm:p-[30px]">
              <p className="text-[12px] font-semibold tracking-[1.6px]">
                EJEMPLO · SEIVA DESDE <span className="underline">$395.000.000</span>
              </p>
              <div className="flex justify-between gap-4 text-[16px]">
                <span className="text-[var(--texto)]">Cuota inicial (30 %)</span>
                <span className="font-semibold">$118.500.000</span>
              </div>
              <div className="flex justify-between pl-[16px] text-[15px]">
                <span className="text-[var(--texto-suave)]">Separación</span>
                <span className="underline">$2.000.000</span>
              </div>
              <div className="flex justify-between gap-4 pl-[16px] text-[15px]">
                <span className="text-[var(--texto-suave)]">Cuotas mensuales</span>
                <span className="underline">34 de $3.426.000</span>
              </div>
              <div className="flex justify-between gap-4 border-t border-[#eae2d3] pt-[14px] text-[16px]">
                <span className="text-[var(--texto)]">Saldo contra entrega (70 %)</span>
                <span className="font-semibold">$276.500.000</span>
              </div>
              <p className="text-[12.5px] text-[var(--texto-suave)]">Ejemplo con precio de referencia. Tu asesor ajusta el plan a tu caso.</p>
            </div>
            <a
              href={COTIZAR}
              className="flex h-[52px] items-center justify-center rounded-[4px] bg-[var(--verde)] text-[16px] font-semibold text-[var(--crema)] transition hover:brightness-110"
            >
              Recibir mi plan de pagos
            </a>
          </div>
        </div>
      </section>

      {/* 7 · Respaldo */}
      <section className={`${contenedor} flex flex-col gap-[40px] pb-16 pt-16 md:pb-[96px] md:pt-[130px]`}>
        <div className="flex flex-col gap-[14px]">
          <p className="eyebrow">Respaldo</p>
          <h2 className="titulo-seccion">Quién está detrás de OLIV</h2>
        </div>
        <div className="grid gap-[32px] sm:grid-cols-2 lg:grid-cols-4">
          {respaldo.map(([nombre, texto]) => (
            <div key={nombre} className="flex flex-col gap-[5px] border-t-2 border-[var(--verde)] pt-[18px]">
              <h3 className="serif text-[26px] font-semibold">{nombre}</h3>
              <p className="text-[14.5px] leading-[21.75px] text-[var(--texto)]">{texto}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2 rounded-[4px] border border-[var(--borde)] bg-[var(--tarjeta)] px-[24px] py-[22px] sm:flex-row sm:items-center sm:justify-between">
          <span className="text-[12px] font-semibold tracking-[1.5px]">SALA DE VENTAS</span>
          <span className="text-[15px]">
            KM 12 Vía al Mar · <span className="underline">8 am a 5 pm</span>
          </span>
        </div>
      </section>

      {/* 8 · Desde el exterior */}
      <section className="bg-[var(--verde-exterior)] py-16 text-[var(--crema)] md:py-[96px]">
        <div className={`${contenedor} flex flex-col gap-10 lg:flex-row lg:gap-[80px]`}>
          <div className="flex flex-1 flex-col">
            <p className="eyebrow !text-[var(--oro-claro)]">Desde el exterior</p>
            <h2 className="titulo-seccion mt-[20px]">
              ¿Vives fuera de Colombia?
              <br /> Compra desde donde estás.
            </h2>
            <p className="mt-[15px] text-[14.5px] leading-[22.48px] text-[#f5f0e8cc]">
              Precios en pesos colombianos. Si no resides en Colombia, con la ayuda de Alianza Fiduciaria y Alianza Valores puedes
              transferir tus recursos desde el exterior.
            </p>
          </div>
          <div className="flex flex-1 flex-col gap-[22px]">
            <ol className="flex flex-col gap-[16px]">
              {[
                "Recibe tu cotización por WhatsApp o correo.",
                "Conoce OLIV por videollamada, en tu horario.",
                <>
                  Vincúlate y paga en línea a través de <span className="underline">Alianza Fiduciaria</span>.
                </>,
              ].map((texto, i) => (
                <li key={i} className="flex items-center gap-[14px] text-[16px] sm:text-[17px]">
                  <span className="flex size-[34px] shrink-0 items-center justify-center rounded-full border border-[var(--oro-claro)] text-[14px] font-semibold text-[var(--oro-claro)]">
                    {i + 1}
                  </span>
                  <span>{texto}</span>
                </li>
              ))}
            </ol>
            <div>
              <BotonOro>
                <img src={icoVideo} alt="" className="size-[18px]" />
                Agendar una videollamada
              </BotonOro>
            </div>
          </div>
        </div>
      </section>

      {/* 10 · Cierre */}
      <section>
        <div className="bg-[#efe8db] py-16 md:py-[88px]">
          <div className={`${contenedor} flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between`}>
            <div className="flex max-w-[640px] flex-col gap-[14px] lg:pb-[39px]">
              <p className="eyebrow !text-[var(--oro-claro)]">Tu cotización</p>
              <h2 className="serif text-[38px] font-semibold leading-[1.05] text-[var(--verde-oscuro)] md:text-[52px] md:leading-[53px]">
                Recibe tu cotización y tu plan
                <br className="hidden md:block" /> de pagos por WhatsApp
              </h2>
            </div>
            <a
              href={COTIZAR}
              className="inline-flex h-[60px] shrink-0 items-center justify-center gap-[10px] self-start rounded-[4px] bg-[var(--oro)] px-[36px] text-[18px] lg:self-auto font-semibold text-[var(--verde)] transition hover:brightness-105"
            >
              Quiero mi cotización
              <img src={icoFlecha20} alt="" className="size-[20px]" />
            </a>
          </div>
        </div>
        <div className="bg-[#ece8dc] py-16 md:py-[96px]">
          <div className={contenedor}>
            <div id="cotizar" className="mx-auto max-w-[890px] scroll-mt-6 rounded-2xl border border-[#ece6da] bg-white px-4 py-8 shadow-[0_30px_70px_-10px_rgba(28,43,26,0.25)] sm:px-10 sm:py-10 md:px-[50px] md:py-[50px]">
              <h2 className="serif px-2 text-[28px] font-semibold leading-tight sm:px-0 md:text-[32px]">Regístrate y accede a precios de lanzamiento</h2>
              <p className="mt-2 px-2 text-[15px] text-[var(--texto-suave)] sm:px-0 md:text-[16px]">
                Déjanos tus datos para recibir información exclusiva y prioritaria.
              </p>
              <div className="-mx-4 mt-6 sm:mx-auto sm:mt-8 sm:max-w-[690px]">
                <HubSpotForm />
              </div>
              <p className="mt-8 text-center text-[13px] font-semibold text-[var(--texto-suave)]">
                Al enviar aceptas nuestra{" "}
                <a href="/politica-de-tratamiento-de-datos" className="underline hover:text-[var(--verde)]">
                  política de tratamiento de datos
                </a>{" "}
                y ser contactado por OLIV Cartagena vía WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 11 · Pie legal */}
      <footer className="bg-[#e9e3d8] pb-[56px] pt-[48px]">
        <div className={`${contenedor} flex flex-col gap-[14px]`}>
          <div className="flex items-end gap-[16px]">
            <Logo />
            <span className="serif text-[20px] italic text-[var(--vino)]">es buen vivir.</span>
          </div>
          <div className="text-[13px] leading-[19.5px] text-[var(--texto)]">
            <p>KM 12 Vía al Mar, Zona Norte, Cartagena de Indias.</p>
            <p>AED Constructores S.A.S.</p>
            <a href="/politica-de-tratamiento-de-datos" className="text-[var(--verde)] underline">
              Política de tratamiento de datos
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
