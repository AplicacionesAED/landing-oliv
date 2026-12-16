import {
  ArrowRight,
  Clock,
  House,
  KeyRound,
  Lock,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Video,
} from "lucide-react";
import { HubSpotForm } from "../components/HubSpotForm";
import logoClaro from "@/assets/logo-oliv-claro.webp";
import logoVerde from "@/assets/logo-oliv-verde.webp";
import "./Home.css";

const COTIZAR = "#cotizar";

const razones = [
  {
    img: "/slides/urbanismo-vista-aerea.webp",
    titulo: "Más espacio para ti y tu familia",
    texto: "La baja densidad no es un detalle técnico: es más aire, más disfrute y más calma cada día.",
    chips: ["7 hectáreas", "9 torres", "432 apartamentos"],
  },
  {
    img: "/slides/paisajismo-sangregado.webp",
    titulo: "Un bosque que vuelve a crecer",
    texto:
      "El bosque seco tropical casi desaparece de la región. La Dra. Sofía Lissbrant (PhD, Purdue), exjefa de proyectos del Jardín Botánico de Cartagena, diseñó su restauración en OLIV con especies nativas como el Sangregado y el Ébano.",
  },
  {
    img: "/slides/portada-hero.webp",
    titulo: "Tu dinero, en Alianza Fiduciaria",
    texto:
      "Los aportes de tu cuota inicial se consignan en Alianza Fiduciaria. Construyen AED Constructores y J&S Constructora.",
  },
];

type Tipologia = {
  torre: string;
  tipo: string;
  alcobas: string;
  area: string;
  uso: string;
  precio: string;
  img: string;
};

const vivir: Tipologia[] = [
  { torre: "LIVA", tipo: "A", alcobas: "3 alcobas · 2 baños", area: "92,30 m²", uso: "Uso residencial", precio: "$817.000.000", img: "/slides/interior-sala-comedor.webp" },
  { torre: "LIVA", tipo: "B", alcobas: "2 alcobas · 2 baños", area: "65,59 m²", uso: "Uso residencial", precio: "$580.644.000", img: "/slides/torre-seiva-intro.webp" },
];

const invertir: Tipologia[] = [
  { torre: "SEIVA", tipo: "A", alcobas: "2 alcobas · 2 baños", area: "65,12 m²", uso: "Turístico habilitado", precio: "$530.000.000", img: "/slides/interior-sala-comedor.webp" },
  { torre: "SEIVA", tipo: "B", alcobas: "1 alcoba · 1 baño", area: "41,7 m²", uso: "Turístico habilitado", precio: "$395.000.000", img: "/slides/interior-sala-cocina.webp" },
];

const dia = [
  { hora: "6:30 A. M.", texto: "Caminas entre jardines y árboles nativos.", img: "/slides/amenidades-yoga.webp" },
  { hora: "10:00 A. M.", texto: "Yoga al aire libre, entre jardines.", img: "/home/yoga.webp" },
  { hora: "4:00 P. M.", texto: "Tarde de piscina, sin salir de casa.", img: "/slides/amenidades-piscina.webp" },
  { hora: "5:00 P. M.", texto: "Tus hijos jugando al aire libre, lejos de las pantallas.", img: "/slides/parque-infantil.webp" },
  { hora: "5:30 P. M.", texto: "Un partido con amigos, cuando baja el sol.", img: "/home/canchas.webp" },
  { hora: "6:00 P. M.", texto: "Entrenas a tu ritmo, con vista a los árboles.", img: "/slides/amenidades-gimnasio.webp" },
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

// Página de 1440 px con 120 px de margen lateral (contenido de 1200 px), como en el Figma.
const contenedor = "mx-auto w-full max-w-[1440px] px-6 md:px-12 xl:px-[120px]";
const tituloSeccion = "serif text-[36px] font-medium leading-[1.05] md:text-[50px] md:leading-[50px]";

const BotonOro = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <a
    href={COTIZAR}
    className={`inline-flex h-[52px] items-center justify-center gap-2 rounded-[3px] bg-[var(--oro)] px-8 text-[16px] font-medium text-[var(--verde-texto)] transition hover:brightness-105 ${className}`}
  >
    {children}
  </a>
);

const OpcionHero = ({
  icono,
  fondoIcono,
  titulo,
  torre,
  colorTorre,
  precio,
  area,
}: {
  icono: React.ReactNode;
  fondoIcono: string;
  titulo: string;
  torre: string;
  colorTorre: string;
  precio: string;
  area: string;
}) => (
  <a
    href={COTIZAR}
    className="flex flex-col items-center rounded-lg border border-[#e6ddcd] bg-white px-3 py-5 text-center transition hover:border-[var(--oro)] hover:shadow-md"
  >
    <span className={`mb-3 flex h-12 w-12 items-center justify-center rounded-full ${fondoIcono}`}>{icono}</span>
    <span className="serif text-[27px] font-medium leading-tight">{titulo}</span>
    <span className={`mt-1 text-[10px] font-medium tracking-[0.18em] ${colorTorre}`}>{torre}</span>
    <span className="mt-3 text-[14px] font-semibold">
      Desde <span className="underline underline-offset-2">{precio}</span>
    </span>
    <span className="text-[14px] font-semibold">Con parqueadero incluido</span>
    <span className="mt-1 text-[12.5px] text-[#5f5f55]">
      Área privada desde <span className="underline underline-offset-2">{area}</span>
    </span>
  </a>
);

const TarjetaTipologia = ({ t, etiqueta, colorPunto }: { t: Tipologia; etiqueta: string; colorPunto: string }) => (
  <article className="overflow-hidden rounded-[4px] border border-[#e6ddcd] bg-[var(--tarjeta)]">
    <div className="relative h-[240px] md:h-[300px]">
      <img src={t.img} alt={`Render interior ${t.torre} Tipo ${t.tipo}`} className="h-full w-full object-cover" loading="lazy" />
      <span className="absolute bottom-3 left-3 rounded-[2px] bg-[#2f3c20]/85 px-2 py-1 text-[12px] text-white/90">
        Render interior de referencia
      </span>
    </div>
    <div className="px-7 pb-6 pt-7">
      <p className="flex items-center gap-2 text-[10px] font-medium tracking-[0.15em] text-[var(--vino)]">
        <span className={`h-1.5 w-1.5 rounded-full ${colorPunto}`} />
        {etiqueta}
      </p>
      <h3 className="serif mt-2 text-[32px] font-medium leading-tight">
        {t.torre} · Tipo <span className="underline underline-offset-4">{t.tipo}</span>
      </h3>
      <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-3 text-[14px]">
        <div>
          <dt className="text-[12px] text-[#6b6b60]">Alcobas y baños</dt>
          <dd className="font-medium">{t.alcobas}</dd>
        </div>
        <div>
          <dt className="text-[12px] text-[#6b6b60]">Área privada desde</dt>
          <dd className="font-medium underline underline-offset-2">{t.area}</dd>
        </div>
        <div>
          <dt className="text-[12px] text-[#6b6b60]">Uso</dt>
          <dd className="font-medium">{t.uso}</dd>
        </div>
      </dl>
      <div className="mt-4 border-t border-[#e6ddcd] pt-4">
        <p className="flex items-baseline gap-2">
          <span className="text-[12.5px] text-[#6b6b60]">Desde</span>
          <span className="serif text-[34px] font-semibold leading-none underline underline-offset-4">{t.precio}</span>
        </p>
        <p className="ml-[46px] mt-1 text-[13px] text-[#6b6b60]">Con parqueadero incluido</p>
      </div>
      <a
        href={COTIZAR}
        className="mt-4 flex h-12 items-center justify-center rounded-[3px] border border-[var(--verde-texto)] text-[16px] font-medium transition hover:bg-[var(--verde)] hover:text-white"
      >
        Cotizar este apartamento
      </a>
    </div>
  </article>
);

const SeccionTipologias = ({
  titulo,
  items,
  etiqueta,
  colorPunto,
}: {
  titulo: string;
  items: Tipologia[];
  etiqueta: string;
  colorPunto: string;
}) => (
  <div className={contenedor}>
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="eyebrow">Tipologías</p>
        <h2 className={`${tituloSeccion} mt-3`}>{titulo}</h2>
      </div>
      <p className="max-w-[310px] text-[14px] leading-relaxed text-[#5f5f55] md:mr-16">
        Precios de referencia de la lista vigente. En tu cotización recibes todas las tipologías disponibles.
      </p>
    </div>
    <div className="mt-10 grid gap-[26px] md:grid-cols-2">
      {items.map((t) => (
        <TarjetaTipologia key={t.torre + t.tipo} t={t} etiqueta={etiqueta} colorPunto={colorPunto} />
      ))}
    </div>
  </div>
);

function Home() {
  return (
    <div className="home-oliv min-h-screen">
      {/* Hero */}
      <header className="relative mx-auto max-w-[1440px] overflow-hidden text-white">
        <img src="/slides/urbanismo-vista-aerea.webp" alt="" className="absolute inset-0 h-full w-full object-cover object-top" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1f2a14]/90 via-[#1f2a14]/60 to-[#1f2a14]/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1f2a14]/40 via-transparent to-[#1f2a14]/50" />

        <div className="relative flex min-h-[858px] flex-col px-6 pb-8 pt-7 md:px-12 xl:px-[120px]">
          <div className="flex items-center justify-between">
            <img src={logoClaro} alt="OLIV Cartagena" className="h-[47px] w-auto" />
            <a
              href={COTIZAR}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/70 px-5 text-[14px] transition hover:bg-white/10"
            >
              <MessageCircle size={15} />
              Quiero Cotizar
            </a>
          </div>

          <div className="mt-12 grid items-start gap-12 lg:mt-[88px] lg:grid-cols-[1fr_470px]">
            <div className="lg:pt-[68px]">
              <p className="flex items-center gap-2 text-[12px] font-medium tracking-[0.2em]">
                <span className="h-2 w-2 rounded-full bg-[#9bc35a]" />
                EN PREVENTA
              </p>
              <h1 className="serif mt-4 max-w-[650px] text-[44px] font-medium leading-[1.05] md:text-[68px] md:leading-[66px]">
                Apartamentos rodeados de bosque nativo en la Zona Norte de Cartagena
              </h1>
              <p className="serif mt-6 text-[28px] italic text-[#e9dfc6]">Cartagena, con espacio para respirar.</p>
              <p className="mt-4 flex items-center gap-2 text-[16px]">
                <MapPin size={16} />
                KM 12 Vía al Mar
              </p>
            </div>

            {/* Tarjeta de cotización */}
            <div className="relative overflow-hidden rounded-xl bg-[var(--tarjeta)] text-[var(--verde-texto)] shadow-2xl">
              <div className="absolute left-0 top-0 h-[3px] w-1/5 bg-[var(--oro)]" />
              <div className="px-7 pb-3 pt-7">
                <div className="flex items-center justify-between">
                  <p className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.15em] text-[var(--oro-texto)]">
                    <Clock size={12} />
                    MENOS DE 1 MINUTO
                  </p>
                  <p className="text-[14px] text-[#6b6b60]">Paso 1 de 5</p>
                </div>
                <h2 className="serif mt-3 text-[34px] font-medium leading-[1.1]">Recibe tu cotización por WhatsApp</h2>
                <p className="mt-3 text-[16.5px] font-medium">Primero, ¿para qué lo buscas?</p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <OpcionHero
                    icono={<House size={22} className="text-[var(--vino)]" />}
                    fondoIcono="bg-[#f1e4e7]"
                    titulo="Para vivir"
                    torre="LIVA"
                    colorTorre="text-[var(--vino)]"
                    precio="$580.000.000"
                    area="65 m²"
                  />
                  <OpcionHero
                    icono={<KeyRound size={22} className="text-[var(--verde-texto)]" />}
                    fondoIcono="bg-[#ebeedf]"
                    titulo="Para invertir"
                    torre="SEIVA · USO TURÍSTICO"
                    colorTorre="text-[var(--verde-texto)]"
                    precio="$395.000.000"
                    area="41,7 m²"
                  />
                </div>
                <a href={COTIZAR} className="mt-4 block text-center text-[14px] underline underline-offset-2">
                  Aún lo estoy decidiendo
                </a>
              </div>
              <p className="flex items-center gap-2 bg-[#efe9dd] px-7 py-3 text-[12.5px] text-[#4f4f45]">
                <Lock size={12} className="shrink-0" />
                Sin compromiso. Incluye plan de pagos y Bono aplicado a tu inmueble.
              </p>
            </div>
          </div>

          <div className="mt-auto flex flex-col gap-2 pt-10 text-[14px] text-white/80 md:flex-row md:items-center md:justify-between">
            <p className="flex items-center gap-2">
              <ShieldCheck size={13} />
              Tus aportes se consignan en Alianza Fiduciaria · Construyen AED Constructores y J&amp;S Constructora
            </p>
            <p>Render ilustrativo</p>
          </div>
        </div>
      </header>

      {/* Torres bajas + Por qué OLIV */}
      <section className="pb-16 pt-[106px]">
        <div className={contenedor}>
          <div className="relative h-[340px] overflow-hidden md:h-[666px]">
            <img src="/home/torres-jardin.webp" alt="Torres de OLIV entre jardines" className="h-full w-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-black/15" />
            <p className="serif absolute inset-x-6 top-[52%] -translate-y-1/2 text-center text-[26px] font-medium uppercase leading-[0.95] text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.35)] md:text-[36px]">
              Torres bajas separadas
              <br />
              por naturaleza
            </p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-[648px_1fr] lg:items-end lg:gap-x-0">
            <div>
              <p className="eyebrow">Por qué OLIV</p>
              <h2 className={`${tituloSeccion} mt-3 max-w-[540px]`}>
                Cartagena lo tiene todo. OLIV te da un espacio para vivirlo mejor.
              </h2>
              <p className="mt-4 max-w-[520px] text-[17px] leading-[1.55] text-[#4f4f45]">
                Playa, historia y ritmo, sí; y ahora un lugar donde abres la ventana y ves verde.
              </p>
            </div>
            <p className="serif max-w-[500px] text-[26px] italic leading-[1.2] text-[#4f5a3f] md:text-[32px]">
              Por eso en OLIV decidimos baja densidad, decidimos respetar la vegetación, decidimos crecer distinto.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {razones.map((r) => (
              <article key={r.titulo} className="flex flex-col overflow-hidden rounded-[4px] border border-[#e6ddcd] bg-[var(--tarjeta)]">
                <img src={r.img} alt="" className="h-[200px] w-full object-cover" loading="lazy" />
                <div className="flex flex-1 flex-col p-8">
                  <h3 className="serif text-[30px] font-medium leading-[32px]">{r.titulo}</h3>
                  <p className="mt-3 text-[15.5px] leading-6 text-[#4f4f45]">{r.texto}</p>
                  {r.chips && (
                    <div className="mt-auto flex flex-wrap gap-2 pt-8">
                      {r.chips.map((c) => (
                        <span key={c} className="flex h-[30px] items-center rounded-full bg-[#eee7da] px-3 text-[13px]">
                          {c}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Tipologías */}
      <section className="space-y-[52px] bg-[var(--arena-oscura)] py-24">
        <SeccionTipologias titulo="Elige cómo quieres vivir OLIV" items={vivir} etiqueta="PARA VIVIR" colorPunto="bg-[var(--vino)]" />
        <SeccionTipologias titulo="Elige cómo quieres invertir en OLIV" items={invertir} etiqueta="PARA INVERTIR" colorPunto="bg-[var(--oliva)]" />
      </section>

      {/* Un día en OLIV */}
      <section className="bg-[var(--verde)] pb-24 pt-[110px] text-[#f4efe7]">
        <div className={contenedor}>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow !text-[var(--oro)]">La vida en OLIV</p>
              <h2 className="serif mt-3 text-[36px] font-medium leading-[1.05] md:text-[52px]">Un día en OLIV</h2>
              <p className="mt-2 text-[17px] text-white/80">Así se siente vivir rodeado de bosque nativo.</p>
            </div>
            <BotonOro className="md:w-[244px]">
              Quiero mi cotización <ArrowRight size={14} />
            </BotonOro>
          </div>
          <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {dia.map((d) => (
              <figure key={d.hora} className="relative h-[400px] overflow-hidden rounded-[4px] lg:h-[460px]">
                <img src={d.img} alt="" className="h-full w-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <figcaption className="absolute bottom-8 left-5 right-5">
                  <p className="text-[12px] tracking-[0.2em] text-white/80">{d.hora}</p>
                  <p className="serif mt-1 text-[24px] font-medium leading-[28px] text-white">{d.texto}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-2.5">
            {amenidades.map((a) => (
              <span key={a} className="flex h-9 items-center rounded-full border border-white/40 px-4 text-[13.5px]">
                {a}
              </span>
            ))}
            <a href={COTIZAR} className="flex h-9 items-center rounded-full border border-white/40 px-4 text-[13.5px] underline underline-offset-2">
              + amenidades
            </a>
          </div>
        </div>
      </section>

      {/* Ubicación */}
      <section className="pb-[104px] pt-24">
        <div className={`${contenedor} grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-20 xl:grid-cols-[622px_1fr]`}>
          <div className="rounded-[4px] border border-[#ddd4c4] bg-[var(--arena-oscura)] p-5 xl:-ml-[60px] xl:w-[682px]">
            <MapPin size={22} className="mx-auto mb-3 text-[var(--verde-texto)]" />
            <div className="relative aspect-[1.57] w-full overflow-hidden">
              {/* El mapa del proyecto trae la leyenda a la derecha; se recorta para mostrar solo el mapa, como en el Figma. */}
              <img
                src="/slides/mapa-ubicacion.webp"
                alt="Mapa de ubicación de OLIV en el KM 12 Vía al Mar"
                className="absolute left-0 top-1/2 w-[136%] max-w-none -translate-y-1/2"
                loading="lazy"
              />
            </div>
            <p className="mt-3 text-center text-[10px] tracking-[0.15em] text-[#6b6b60]">MAPA DE GOOGLE · KM 12 VÍA AL MAR</p>
          </div>
          <div>
            <p className="eyebrow">Ubicación</p>
            <h2 className={`${tituloSeccion} mt-3`}>Cerca de todo lo que necesitas</h2>
            <p className="mt-4 text-[18px] font-semibold">KM 12 Vía al Mar, Zona Norte de Cartagena de Indias,</p>
            <ul className="mt-3">
              {cercanias.map(([lugar, tiempo]) => (
                <li key={lugar} className="flex h-[49px] items-center justify-between border-b border-[#ddd4c4] text-[18px]">
                  <span>{lugar}</span>
                  <span className="font-semibold">{tiempo}</span>
                </li>
              ))}
            </ul>
            <p className="serif mt-6 text-[24px] italic leading-snug text-[#4f5a3f]">
              Y un entorno que no se repite: con la reserva natural de un arroyo que no se puede replicar.
            </p>
          </div>
        </div>
      </section>

      {/* Forma de pago */}
      <section className="bg-[var(--arena-oscura)] py-24">
        <div className={`${contenedor} grid gap-10 lg:grid-cols-[1fr_560px] lg:items-start`}>
          <div>
            <p className="eyebrow">Forma de pago</p>
            <h2 className={`${tituloSeccion} mt-3`}>
              Paga tu cuota inicial
              <br />
              mientras construimos
            </h2>
            <ol className="mt-6 space-y-[30px]">
              {[
                ["Separa tu apartamento", <>Con <span className="underline underline-offset-2">$2'000.000</span>.</>],
                ["Completa el 30 % durante la obra", "En cuotas mensuales que se consignan en Alianza Fiduciaria."],
                ["Paga el 70 % contra entrega", "Con tu crédito hipotecario o con recursos propios."],
              ].map(([titulo, texto], i) => (
                <li key={i} className="flex items-center gap-4">
                  <span className="serif flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--verde)] text-[14px] text-white">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-[19px] font-medium">{titulo}</p>
                    <p className="text-[15px] text-[#4f4f45]">{texto}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <div className="rounded-[4px] bg-[var(--tarjeta)] px-7 py-6 text-[16px]">
              <p className="text-[11px] font-medium tracking-[0.2em]">
                EJEMPLO · SEIVA DESDE <span className="underline underline-offset-2">$395.000.000</span>
              </p>
              <div className="mt-3 flex justify-between">
                <span>Cuota inicial (30 %)</span>
                <span className="font-semibold">$118.500.000</span>
              </div>
              <div className="mt-3 flex justify-between pl-4 text-[14px] text-[#4f4f45]">
                <span>Separación</span>
                <span className="underline underline-offset-2">$2.000.000</span>
              </div>
              <div className="mt-3 flex justify-between pl-4 text-[14px] text-[#4f4f45]">
                <span>Cuotas mensuales</span>
                <span className="underline underline-offset-2">34 de $3.426.000</span>
              </div>
              <div className="mt-4 flex justify-between border-t border-[#e6ddcd] pt-4">
                <span>Saldo contra entrega (70 %)</span>
                <span className="font-semibold">$276.500.000</span>
              </div>
              <p className="mt-3 text-[12.5px] text-[#6b6b60]">Ejemplo con precio de referencia. Tu asesor ajusta el plan a tu caso.</p>
            </div>
            <a
              href={COTIZAR}
              className="mt-5 flex h-[52px] items-center justify-center rounded-[3px] bg-[var(--verde)] text-[16.5px] font-medium text-white transition hover:brightness-110"
            >
              Recibir mi plan de pagos
            </a>
          </div>
        </div>
      </section>

      {/* Respaldo */}
      <section className="pb-24 pt-32">
        <div className={contenedor}>
          <p className="eyebrow">Respaldo</p>
          <h2 className={`${tituloSeccion} mt-3`}>Quién está detrás de OLIV</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {respaldo.map(([nombre, texto]) => (
              <div key={nombre} className="border-t-2 border-[var(--verde-texto)] pt-4">
                <h3 className="serif text-[26px] font-medium">{nombre}</h3>
                <p className="mt-1 text-[14px] leading-relaxed text-[#4f4f45]">{texto}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex min-h-[68px] flex-col justify-center gap-2 rounded-[4px] border border-[#e6ddcd] bg-[var(--tarjeta)] px-8 py-4 text-[15px] sm:flex-row sm:items-center sm:justify-between">
            <span className="text-[12px] font-medium tracking-[0.15em]">SALA DE VENTAS</span>
            <span>
              KM 12 Vía al Mar · <span className="underline underline-offset-2">8 am a 5 pm</span>
            </span>
          </div>
        </div>
      </section>

      {/* Desde el exterior */}
      <section className="bg-[var(--verde)] py-24 text-[#f4efe7]">
        <div className={`${contenedor} grid gap-10 lg:grid-cols-[1fr_560px] lg:items-center`}>
          <div>
            <p className="eyebrow !text-[var(--oro)]">Desde el exterior</p>
            <h2 className="serif mt-3 text-[36px] font-medium leading-[1.05] md:text-[52px] md:leading-[52px]">
              ¿Vives fuera de Colombia?
              <br />
              Compra desde donde estás.
            </h2>
            <p className="mt-4 max-w-[600px] text-[14.5px] leading-[1.8] text-white/75">
              Precios en pesos colombianos. Si no resides en Colombia, con la ayuda de Alianza Fiduciaria y Alianza Valores puedes
              transferir tus recursos desde el exterior.
            </p>
          </div>
          <div>
            <ol className="space-y-[14px]">
              {[
                "Recibe tu cotización por WhatsApp o correo.",
                "Conoce OLIV por videollamada, en tu horario.",
                <>
                  Vincúlate y paga en línea a través de <span className="underline underline-offset-2">Alianza Fiduciaria</span>.
                </>,
              ].map((texto, i) => (
                <li key={i} className="flex items-center gap-3 text-[17px]">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--oro)] text-[12px]">
                    {i + 1}
                  </span>
                  <span>{texto}</span>
                </li>
              ))}
            </ol>
            <div className="mt-6">
              <BotonOro className="h-[50px] md:w-[294px]">
                <Video size={15} />
                Agendar una videollamada
              </BotonOro>
            </div>
          </div>
        </div>
      </section>

      {/* Cotización */}
      <section id="cotizar" className="scroll-mt-4">
        <div className="bg-[var(--arena-cotizacion)] py-24">
          <div className={`${contenedor} flex flex-col gap-6 md:flex-row md:items-center md:justify-between`}>
            <div>
              <p className="eyebrow">Tu cotización</p>
              <h2 className="serif mt-3 max-w-[650px] text-[36px] font-medium leading-[1.05] md:text-[54px] md:leading-[56px]">
                Recibe tu cotización y tu plan de pagos por WhatsApp
              </h2>
            </div>
            <BotonOro className="h-[58px] text-[17px] md:w-[284px]">
              Quiero mi cotización <ArrowRight size={15} />
            </BotonOro>
          </div>
        </div>
        <div className="bg-[var(--arena-formulario)] py-24">
          <div className={contenedor}>
            <p className="eyebrow">Formulario</p>
            <div className="mt-6 max-w-[720px]">
              <HubSpotForm />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[var(--arena-footer)] pb-24 pt-[50px]">
        <div className={contenedor}>
          <div className="flex items-end gap-3">
            <img src={logoVerde} alt="OLIV Cartagena" className="h-[42px] w-auto" />
            <span className="serif text-[17px] italic text-[var(--vino)]">es buen vivir.</span>
          </div>
          <div className="mt-4 space-y-[2px] text-[13px] leading-5 text-[#4f4f45]">
            <p>KM 12 Vía al Mar, Zona Norte, Cartagena de Indias.</p>
            <p>AED Constructores S.A.S.</p>
            <a href="/politica-de-tratamiento-de-datos" className="underline underline-offset-2">
              Política de tratamiento de datos
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
