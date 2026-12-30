import { contacto, contactoPagina as t } from "../contenido";
import { Formulario } from "./Contacto";
import { Flecha, Ruido, TituloAcento, whatsapp } from "./Detalles";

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
        <a className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm text-acento-claro underline decoration-acento-claro/40 underline-offset-5 hover:decoration-acento-claro" href={contacto.mapa} target="_blank" rel="noreferrer">
          {t.verMapa} <Flecha diagonal className="w-3.5" />
        </a>
      </div>
      <div className="border-t border-white/12 pt-6">
        <p className="etiqueta text-gris">Escribinos</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {contacto.telefonos.map((tel) => <a key={tel.numero} className={pastilla} href={whatsapp(tel.numero, mensaje)} target="_blank" rel="noreferrer">{tel.etiqueta} <Flecha diagonal className="w-3" /></a>)}
          {contacto.mails.map((m) => <a key={m.direccion} className={pastilla} href={`mailto:${m.direccion}`}>{m.etiqueta}</a>)}
        </div>
      </div>
      <div className="border-t border-white/12 pt-6">
        <p className="etiqueta text-gris">{t.redesTitulo}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {contacto.redes.map((r) => <a key={r.nombre} className={pastilla} href={r.url} target="_blank" rel="noreferrer">{r.nombre}</a>)}
        </div>
      </div>
    </div>
  );
}

/** Página de contacto: encabezado y datos a la izquierda (quedan fijos al bajar en compu) y,
 *  a la derecha, el formulario paso a paso que arma el mensaje de WhatsApp con ambiente,
 *  medidas aproximadas, datos y mensaje. */
export function ContactoPagina() {
  return (
    <section className="oscuro min-h-svh overflow-hidden bg-(image:--resplandor) pt-[calc(var(--nav)+var(--arranque))] pb-[clamp(72px,9vw,140px)]" aria-labelledby="panel-titulo">
      <Ruido id="ruido-contacto-pagina" />
      <div className="ancho grid items-start gap-[clamp(40px,5vw,88px)] compu:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="grid gap-[clamp(32px,4vw,56px)] compu:sticky compu:top-[calc(var(--nav)+24px)]">
          <Encabezado />
          <Datos />
        </div>
        <div className="rounded-[14px] border border-borde bg-carbon p-[clamp(22px,3vw,40px)]">
          <Formulario pasos />
        </div>
      </div>
    </section>
  );
}
