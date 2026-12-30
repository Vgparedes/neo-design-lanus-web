import { contacto, nosotros } from "../contenido";
import { ConAcento, Flecha, Foto } from "./Detalles";

const num = (i: number) => String(i + 1).padStart(2, "0");

function Titulo() {
  return (
    <div data-reveal>
      <p className="etiqueta text-gris-oscuro">{nosotros.etiqueta}</p>
      <h2 id="nosotros-titulo" className="mt-5 max-w-[12ch] text-titulo">{nosotros.titulo}</h2>
    </div>
  );
}

/** Foto del local con esquinas tipo visor, epígrafe y "Cómo llegar" */
function FotoLocal() {
  return (
    <figure data-reveal>
      <div className="relative">
        <Foto src={nosotros.local.src} alt={nosotros.local.alt} grande sizes="(max-width: 900px) 100vw, 50vw" className="aspect-[4/3] w-full rounded-[6px] object-cover" />
        <span aria-hidden="true" className="pointer-events-none absolute -inset-2">
          {["top-0 left-0 border-t border-l", "top-0 right-0 border-t border-r", "bottom-0 left-0 border-b border-l", "right-0 bottom-0 border-r border-b"].map((p) => (
            <span key={p} className={`absolute size-3.5 border-acento ${p}`} />
          ))}
        </span>
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-4 font-mono text-[11px] tracking-[.08em] text-gris-oscuro uppercase">
        <span><span aria-hidden="true" className="text-acento">● </span>{nosotros.local.epigrafe}</span>
        <a href={contacto.mapa} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-acento normal-case tracking-normal font-sans text-sm underline decoration-acento/40 underline-offset-5 hover:decoration-acento">
          Cómo llegar <Flecha diagonal className="w-3.5" />
        </a>
      </figcaption>
    </figure>
  );
}

/** Nosotros: título y frase a la izquierda y la foto del local a la derecha (con "Cómo llegar");
 *  abajo, dos fotos del taller y los principios dibujados como una cajonera. */
export function Nosotros() {
  return (
    <section className="sec-pad bg-papel" id="nosotros" aria-labelledby="nosotros-titulo">
      <div className="ancho">
        <div className="grid items-center gap-[clamp(40px,6vw,104px)] compu:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div className="grid gap-8">
            <Titulo />
            <Frase />
          </div>
          <FotoLocal />
        </div>
        <div className="mt-[clamp(56px,7vw,104px)] grid items-start gap-[clamp(40px,6vw,104px)] compu:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          {/* En celu estas dos fotos no van: alargaban mucho la sección (arriba ya está la del local) */}
          <div className="grid grid-cols-2 gap-2.5 max-compu:hidden" data-reveal>
            {nosotros.fotos.map((f) => (
              <figure key={f.src}>
                <Foto src={f.src} alt={f.alt} grande sizes="(max-width: 900px) 50vw, 20vw" className="aspect-[4/5] w-full rounded-[6px] object-cover" />
                <figcaption className="mt-3 font-mono text-[11px] tracking-[.1em] text-gris-oscuro uppercase"><span aria-hidden="true" className="text-acento">● </span>{f.epigrafe}</figcaption>
              </figure>
            ))}
          </div>
          <Cajonera />
        </div>
      </div>
    </section>
  );
}

function Frase() {
  return (
    <div data-reveal>
      <p className="text-[clamp(30px,3.2vw,46px)] leading-[1.1] tracking-[-.05em]"><ConAcento texto={nosotros.intro} acento={nosotros.acento} /></p>
      <p className="mt-7 max-w-120 text-chico leading-[1.65] text-gris-oscuro">{nosotros.apoyo}</p>
    </div>
  );
}

/* Cajonera: cada principio es un cajón con su tirador; tapa arriba y patas abajo --- */
function Cajonera() {
  return (
    <div data-reveal>
      <div className="h-3 rounded-t-[3px] bg-tinta" aria-hidden="true" />
      <ol className="border-x-[6px] border-tinta bg-blanco">
        {nosotros.principios.map((p, i) => (
          <li key={p.titulo} className="group relative grid grid-cols-[auto_1fr] gap-x-5 border-b-[6px] border-tinta px-[clamp(20px,3vw,40px)] pt-9 pb-7 max-compu:gap-x-4 max-compu:pt-7 max-compu:pb-4">
            {/* Tirador */}
            <span aria-hidden="true" className="absolute top-3.5 left-1/2 h-[5px] w-16 max-compu:top-2.5 max-compu:w-12 -translate-x-1/2 rounded-full bg-tinta/80" />
            <span className="pt-1 font-mono text-[11px] tracking-[.12em] text-acento">{num(i)}</span>
            <div>
              <h3 className="text-sub max-compu:text-[18px]">{p.titulo}</h3>
              <p className="mt-2 text-chico leading-[1.55] text-gris-oscuro max-compu:mt-1 max-compu:text-[14px]">{p.detalle}</p>
            </div>
          </li>
        ))}
      </ol>
      {/* Zócalo y patas */}
      <div aria-hidden="true" className="flex justify-between px-4">
        <span className="h-4 w-3 bg-tinta" />
        <span className="h-4 w-3 bg-tinta" />
      </div>
    </div>
  );
}
