import { contacto, contactoPagina as t } from "../contenido";
import { Formulario } from "./Contacto";
import { Flecha, Ruido, TituloAcento, archivo, whatsapp } from "./Detalles";

const mensaje = "Hola! Quería hacer una consulta.";
const pastilla = "inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-4 text-sm text-white/90 hover:border-white hover:text-white";

/** Encabezado de la página: etiqueta, título (más chico que el de las otras páginas) y bajada */
function Encabezado() {
  return (
    <div>
      <p className="etiqueta text-gris">{t.etiqueta}</p>
      <h1 id="panel-titulo" className={`mt-[clamp(16px,2vw,24px)] max-w-[18ch] text-[clamp(2.4rem,4.4vw,4.4rem)] leading-[1] font-medium tracking-[-.055em]`}>
        <TituloAcento lineas={t.titulo} acento={t.acento} />
      </h1>
      <p className={`mt-5 max-w-120 text-[clamp(16px,1.3vw,18px)] leading-[1.55] text-white/80`}>{t.bajada}</p>
    </div>
  );
}

/** Los datos: dirección con "Cómo llegar" y los canales como botones (sin números ni mails escritos) */
function Datos() {
  return (
    <div className="grid gap-7">
      <div>
        <p className="etiqueta text-gris">{t.dondeTitulo}</p>
        <p className="mt-3 text-[clamp(19px,1.6vw,23px)] leading-tight tracking-[-.03em]">{contacto.direccion}</p>
        <p className="mt-1 text-white/70">{contacto.localidad}</p>
        {/* Mapa fijo (imagen de OpenStreetMap pasada a los colores de la web): carga liviano y
            al tocarlo abre Google Maps. El local está justo en el centro de la imagen. */}
        <a href={contacto.mapa} target="_blank" rel="noreferrer" className="group relative mt-4 block aspect-[16/10] overflow-hidden rounded-[10px] border border-white/12" aria-label={`${t.verMapa}: ${contacto.direccion}`}>
          <img src={archivo("img/mapa-local.webp")} alt="" width={1200} height={900} loading="lazy" decoding="async" className="size-full object-cover transition-[scale] duration-700 ease-krsp group-hover:scale-105" />
          <span aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-1/2">
            <span className="absolute top-1/2 left-1/2 size-16 -translate-1/2">
              {["top-0 left-0 border-t border-l", "top-0 right-0 border-t border-r", "bottom-0 left-0 border-b border-l", "right-0 bottom-0 border-r border-b"].map((p) => <span key={p} className={`absolute size-3 border-acento-claro ${p}`} />)}
            </span>
            <span className="relative block size-3 rounded-full bg-acento-claro shadow-[0_0_0_6px_rgb(242_184_198/.25)]" />
          </span>
          <span className="absolute top-[calc(50%+40px)] left-1/2 -translate-x-1/2 rounded-[4px] bg-negro/85 px-2 py-1 font-mono text-[10.5px] tracking-[.12em] whitespace-nowrap text-white">NEO DESIGN</span>
          <span className="absolute bottom-2 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-negro/85 px-3 py-1.5 text-[13px] text-white">{t.verMapa} <Flecha diagonal className="w-3" /></span>
          <span className="absolute right-2 bottom-2 text-[10px] text-white/60">© OpenStreetMap</span>
        </a>
      </div>
      <div className="border-t border-white/12 pt-6">
        {/* Un solo bloque con todos los canales: WhatsApp, mails y redes */}
        <p className="etiqueta text-gris">{t.canalesTitulo}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {contacto.telefonos.map((tel) => <a key={tel.numero} className={pastilla} href={whatsapp(tel.numero, mensaje)} target="_blank" rel="noreferrer">{tel.etiqueta} <Flecha diagonal className="w-3" /></a>)}
          {contacto.mails.map((m) => <a key={m.direccion} className={pastilla} href={`mailto:${m.direccion}`}>{m.etiqueta}</a>)}
          {contacto.redes.map((r) => <a key={r.nombre} className={pastilla} href={r.url} target="_blank" rel="noreferrer">{r.nombre}</a>)}
        </div>
      </div>
    </div>
  );
}

/** Página de contacto (arranca más cerca del header que las otras páginas: acá importa llegar
 *  rápido al formulario): encabezado y datos a la izquierda (quedan fijos al bajar en compu) y,
 *  a la derecha, el formulario paso a paso que arma el mensaje de WhatsApp con ambiente,
 *  medidas aproximadas, datos y mensaje. */
export function ContactoPagina() {
  return (
    <section className="oscuro min-h-svh overflow-clip bg-(image:--resplandor) pt-[calc(var(--nav)+clamp(24px,5vh,56px))] pb-[clamp(72px,9vw,140px)]" aria-labelledby="panel-titulo">
      <Ruido id="ruido-contacto-pagina" />
      <div className="ancho grid items-start gap-[clamp(40px,5vw,88px)] compu:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* En compu: encabezado y datos a la izquierda (fijos al bajar). En celu esta columna se
            "desarma" (contents) para que el orden sea encabezado → formulario → datos y mapa. */}
        <div className="grid gap-[clamp(32px,4vw,56px)] max-compu:contents compu:sticky compu:top-[calc(var(--nav)+24px)]">
          <div className="max-compu:order-1"><Encabezado /></div>
          <div className="max-compu:order-3"><Datos /></div>
        </div>
        <div className="rounded-[14px] border border-borde bg-carbon p-[clamp(22px,3vw,40px)] max-compu:order-2">
          <Formulario pasos />
        </div>
      </div>
    </section>
  );
}
