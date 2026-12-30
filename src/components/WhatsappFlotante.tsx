import { useEffect, useState } from "react";
import { contacto } from "../contenido";
import { whatsapp } from "./Detalles";
import { Icono } from "./Pie";

/** Botón fijo de WhatsApp (círculo bordó con el ícono), solo en celu y tablet. Aparece después de la primera pantalla y se
 *  esconde cuando ya se ve la sección de contacto o el pie (ahí ya hay botones de WhatsApp). */
export function WhatsappFlotante() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const destinos = [document.querySelector("#contacto"), document.querySelector("footer")].filter(Boolean) as Element[];
    const enPantalla = new Set<Element>();
    const actualizar = () => setVisible(scrollY > innerHeight * 0.8 && enPantalla.size === 0);
    const obs = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? enPantalla.add(e.target) : enPantalla.delete(e.target))); actualizar(); });
    destinos.forEach((d) => obs.observe(d));
    addEventListener("scroll", actualizar, { passive: true });
    return () => { obs.disconnect(); removeEventListener("scroll", actualizar); };
  }, []);

  const base = `fixed right-4 bottom-4 z-40 transition-[opacity,translate] duration-300 ease-krsp compu:hidden ${visible ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`;
  const href = whatsapp(contacto.whatsapp, "Hola! Quería hacer una consulta.");

  return (
    <a href={href} target="_blank" rel="noreferrer" tabIndex={visible ? 0 : -1} aria-label="Escribinos por WhatsApp" className={`${base} grid size-14 place-items-center rounded-full bg-acento text-white shadow-[0_12px_30px_-8px_rgb(0_0_0/.6)] ring-1 ring-white/20`}>
      <Icono nombre="whatsapp" className="w-7" />
    </a>
  );
}
