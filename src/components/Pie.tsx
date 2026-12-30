import { SITIO_KRSP, contacto, nav, pie, sitio, type Ruta } from "../contenido";
import { Flecha, MarcaNDL, archivo, enlace, ir, whatsapp } from "./Detalles";

/** Firma de KRSp: el logo en blanco y chico (como en Pereda), sobre el pie oscuro */
const logoKrsp = <img src={archivo("img/logo-krsp-blanco.png")} alt="KRSp" width={339} height={72} loading="lazy" className="h-4.5 w-auto opacity-90" />;
const mensaje = "Hola! Quería hacer una consulta.";
const pastilla = "inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-4 text-sm max-compu:px-3.5 max-compu:text-[13px] text-white/90 hover:border-white hover:text-white";


/** Fondo del pie, detrás del vidrio esmerilado: manchas suaves de bordó, rosa viejo y lila sobre
 *  el bordó noche (solo colores de la marca; el vidrio necesita color atrás para lucirse).
 *  El resplandor arranca ANTES del pie, en el aire de abajo de la sección anterior (el mismo alto
 *  que ese aire, así no pisa el plano de "Contanos tu idea"): sube más por los costados que por
 *  el centro y aparece de a poco (una máscara lo hace transparente arriba), sin corte entre las dos. */
function Fondo() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 -top-[clamp(88px,10vw,160px)] -z-10
        [mask-image:linear-gradient(to_bottom,transparent,#000_50%)]
        bg-[radial-gradient(30%_60%_at_4%_42%,rgb(97_3_38/.5),transparent),radial-gradient(46%_58%_at_96%_34%,rgb(242_184_198/.13),transparent),radial-gradient(40%_50%_at_25%_80%,rgb(97_3_38/.3),transparent),radial-gradient(45%_45%_at_58%_100%,rgb(185_170_174/.2),transparent)]"
    />
  );
}

const titulo = "etiqueta mb-2 text-gris";
const link = "inline-flex min-h-11 items-center gap-2 text-sm text-white/85 hover:text-white";

/** Pie: fondo con un degradé de los colores de la marca y encima un panel de vidrio esmerilado
 *  oscuro con las secciones en una línea; abajo, la marca con su frase, la dirección y los
 *  canales como botones; y al final el ©, el crédito de KRSp y volver arriba.
 *  Sin teléfonos ni mails escritos: van como botones con texto. */
export function Pie({ ruta }: { ruta: Ruta }) {
  return (
    <footer className="relative isolate bg-negro text-white">
      <Fondo />
      {/* Poco aire abajo (casi apoyado en el final de la página) para que el panel no quede flotando */}
      <div className="ancho pt-[clamp(52px,6vw,96px)] pb-[clamp(16px,2vw,28px)]">
        <div className="rounded-[14px] border border-white/15 bg-negro/70 px-[clamp(18px,3vw,40px)] pt-2 pb-[clamp(14px,1.6vw,24px)] backdrop-blur-md compu:-mx-[clamp(0px,1.5vw,28px)]">
          {/* En compu: secciones, marca, dirección y canales. En celu va la lista de abajo (PieCelu) */}
          <div className="max-compu:hidden">
          {/* En celu las secciones van en dos columnas, más compactas */}
          <nav aria-label={pie.secciones} className="flex flex-wrap gap-x-[clamp(20px,3vw,44px)] border-b border-white/15 py-3 max-compu:grid max-compu:grid-cols-2 max-compu:gap-x-4 max-compu:py-2">
            {nav.map((n) => <a key={n.href} href={ir(ruta, n.href)} className="inline-flex min-h-11 items-center text-[clamp(15px,1.4vw,19px)] text-white/90 hover:text-white">{n.texto}</a>)}
            <a href={enlace("contacto")} className="inline-flex min-h-11 items-center text-[clamp(15px,1.4vw,19px)] text-white/90 hover:text-white">Contacto</a>
          </nav>

          <div className="mt-8 grid gap-10 max-compu:mt-5 max-compu:gap-6 compu:grid-cols-[1.2fr_1fr_1.6fr]">
            <div>
              <a href={enlace("")} className="inline-flex min-h-11 items-center gap-3">
                <MarcaNDL />
                <span className="text-[19px] font-medium tracking-[-.03em]">{sitio.nombreCompleto}</span>
              </a>
              <p className="mt-3 max-w-72 text-chico leading-[1.55] text-white/75 max-compu:hidden">{pie.lema}</p>
            </div>
            <section aria-labelledby="pie-donde" className="grid content-start">
              <h2 id="pie-donde" className={titulo}>{pie.donde}</h2>
              <p className="pt-2.5 text-sm leading-[1.6]">{contacto.direccion}<br />{contacto.localidad}</p>
              <a href={contacto.mapa} target="_blank" rel="noreferrer" className={link}>{pie.comoLlegar} <Flecha diagonal className="w-3.5" /></a>
            </section>
            <section aria-labelledby="pie-escribinos" className="grid content-start">
              <h2 id="pie-escribinos" className={titulo}>{pie.escribinos}</h2>
              <div className="mt-1 flex flex-wrap gap-2">
                {contacto.telefonos.map((tel) => <a key={tel.numero} href={whatsapp(tel.numero, mensaje)} target="_blank" rel="noreferrer" className={pastilla}>{tel.etiqueta}</a>)}
                {contacto.mails.map((m) => <a key={m.direccion} href={`mailto:${m.direccion}`} className={pastilla}>{m.etiqueta}</a>)}
                {contacto.redes.map((r) => <a key={r.nombre} href={r.url} target="_blank" rel="noreferrer" className={pastilla}>{r.nombre}</a>)}
              </div>
            </section>
          </div>

          {/* El cierre va adentro del vidrio, así se lee igual sobre cualquier parte del degradé */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-x-7 gap-y-1 max-compu:mt-5 border-t border-white/15 py-2 text-[13px] text-white/72 max-[620px]:flex-col max-[620px]:items-start">
            <span className="inline-flex min-h-11 items-center">© {new Date().getFullYear()} {pie.derechos}</span>
            <span className="inline-flex items-center gap-2.5">
              Página creada por
              {SITIO_KRSP ? <a href={SITIO_KRSP} target="_blank" rel="noreferrer">{logoKrsp}</a> : logoKrsp}
            </span>
            <a href="#main" className="inline-flex min-h-11 items-center hover:text-white">{pie.volver} ↑</a>
          </div>
          </div>
          <div className="compu:hidden"><PieCelu /></div>
        </div>
      </div>
    </footer>
  );
}

/* Íconos simples en trazo (WhatsApp, Instagram, Facebook y mapa) */
const iconos = {
  whatsapp: <path d="M5 19l1.2-3.6A7.5 7.5 0 1 1 9 18.2L5 19Zm4.5-10.2c.3 1.9 2.1 4 4.3 4.6l1-1.1-1.6-.8-.7.6c-.8-.4-1.4-1-1.8-1.8l.6-.7-.8-1.6-1 .8Z" />,
  instagram: <><rect x="4" y="4" width="16" height="16" rx="4.5" /><circle cx="12" cy="12" r="3.6" /><circle cx="16.8" cy="7.2" r=".6" fill="currentColor" /></>,
  facebook: <path d="M13.5 20v-6.5h2.3l.4-2.7h-2.7V9.1c0-.8.3-1.3 1.4-1.3h1.4V5.4c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5v2h-2.3v2.7h2.3V20" />,
  mapa: <><path d="M12 20s6-5.4 6-10a6 6 0 1 0-12 0c0 4.6 6 10 6 10Z" /><circle cx="12" cy="10" r="2.2" /></>,
};
export function Icono({ nombre, className = "w-5" }: { nombre: keyof typeof iconos; className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true" className={className}>{iconos[nombre]}</svg>;
}

/** Pie en celu: la marca y los canales como filas a lo ancho con ícono y flecha (cómodas para
 *  el dedo). Las secciones ya están en el menú de arriba; los mails y la otra línea de WhatsApp,
 *  en la página Contacto. */
function PieCelu() {
  const ig = contacto.redes.find((r) => r.nombre === "Instagram")!;
  const fb = contacto.redes.find((r) => r.nombre === "Facebook")!;
  const filas = [
    { texto: "Escribinos por WhatsApp", href: whatsapp(contacto.whatsapp, mensaje), icono: "whatsapp" as const },
    { texto: "Instagram", href: ig.url, icono: "instagram" as const },
    { texto: "Facebook", href: fb.url, icono: "facebook" as const },
    { texto: pie.comoLlegar, detalle: `${contacto.direccion}, ${contacto.localidad}`, href: contacto.mapa, icono: "mapa" as const },
  ];
  return (
    <div className="py-3">
      <a href={enlace("")} className="inline-flex min-h-11 items-center gap-3">
        <MarcaNDL />
        <span className="text-[18px] font-medium tracking-[-.03em]">{sitio.nombreCompleto}</span>
      </a>
      <ul className="mt-3 border-t border-white/15">
        {filas.map((f) => (
          <li key={f.texto} className="border-b border-white/15">
            <a href={f.href} target="_blank" rel="noreferrer" className="flex min-h-13 items-center gap-3.5 py-2 text-[15px] text-white/90">
              <Icono nombre={f.icono} className="w-5 shrink-0 text-acento-claro" />
              <span className="flex-1">
                {f.texto}
                {f.detalle && <span className="mt-0.5 block text-[13px] leading-snug text-white/60">{f.detalle}</span>}
              </span>
              <Flecha diagonal className="w-3.5 shrink-0 text-white/60" />
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/15 pt-1 text-[12.5px] text-white/70">
        <span className="inline-flex items-center gap-2">Página creada por {SITIO_KRSP ? <a href={SITIO_KRSP} target="_blank" rel="noreferrer">{logoKrsp}</a> : logoKrsp}</span>
        <a href="#main" className="inline-flex min-h-11 items-center hover:text-white">{pie.volver} ↑</a>
      </div>
      <p className="text-[12px] text-white/55">© {new Date().getFullYear()} {pie.derechos}</p>
    </div>
  );
}
