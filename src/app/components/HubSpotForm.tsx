import { useEffect, useId } from "react";

// Formulario "Formulario Vive OLIV - Quiero información" (embed v2: formulario de la versión de API V3).
const PORTAL_ID = "50442232";
const FORM_ID = "2933f4b9-8162-43b2-acde-9313b33c2f43";
const REGION = "na1";
const SCRIPT_SRC = "https://js.hsforms.net/forms/embed/v2.js";
// Campo oculto y opcional del formulario: VIVE / INVIERTE según lo que se elija en el home.
const CAMPO_INTERES = "interes_oliv";

declare global {
  interface Window {
    hbspt?: { forms: { create: (opciones: Record<string, unknown>) => void } };
  }
}

let cargaScript: Promise<void> | null = null;
const cargarScript = () => {
  cargaScript ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.charset = "utf-8";
    script.onload = () => resolve();
    script.onerror = () => {
      cargaScript = null;
      reject(new Error("No cargó el script de formularios de HubSpot"));
    };
    document.head.appendChild(script);
  });
  return cargaScript;
};

// Si se elige antes de que el formulario cargue, el valor se aplica en onFormReady.
let interesElegido: string | null = null;

// El embed v2 dibuja el formulario dentro de un iframe del mismo origen: se busca el campo ahí.
const camposInteres = (): HTMLInputElement[] =>
  [document, ...[...document.querySelectorAll("iframe")].map((f) => f.contentDocument)]
    .filter((d): d is Document => !!d)
    .flatMap((d) => [...d.querySelectorAll<HTMLInputElement>(`input[name="${CAMPO_INTERES}"]`)]);

const aplicarInteres = () => {
  if (!interesElegido) return;
  for (const input of camposInteres()) {
    // El formulario guarda su estado interno: se usa el setter nativo (del iframe) y se avisa con eventos.
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input), "value")?.set?.call(input, interesElegido);
    const Ev = input.ownerDocument.defaultView?.Event ?? Event;
    input.dispatchEvent(new Ev("input", { bubbles: true }));
    input.dispatchEvent(new Ev("change", { bubbles: true }));
  }
};

// Lo que el editor de estilos de HubSpot no permite. El CSS de la página no entra al iframe: se inyecta.
const ESTILOS_FORM = `
form label { font-weight: 500 !important; }
form .hs-input:not([type="checkbox"]):not([type="radio"]) {
  background: #fff !important; border: 1px solid #d8d0c0 !important; border-radius: 6px !important; color: #3c463a !important; box-shadow: none !important;
}
form .hs-input:focus { border-color: #b8943f !important; outline: none !important; box-shadow: 0 0 0 2px rgba(184,148,63,.2) !important; }
form .hs-input.invalid.error { border-color: #6b1f2e !important; }
form .hs-error-msg, form .hs-error-msgs label { color: #6b1f2e !important; }
form a { color: #2e3d1f !important; }
form input[type="checkbox"], form input[type="radio"] { accent-color: #2e3d1f !important; }
form .hs-button {
  border-radius: 6px !important; text-transform: uppercase !important; letter-spacing: 1.5px !important; font-weight: 600 !important;
  transition: background-color .2s !important;
}
form .hs-button:hover, form .hs-button:focus { background-color: #a3822f !important; border-color: #a3822f !important; }
`;

const estilarFormulario = (id: string) => {
  for (const iframe of document.querySelectorAll<HTMLIFrameElement>(`#${id} iframe`)) {
    const doc = iframe.contentDocument;
    if (!doc || doc.getElementById("oliv-estilos")) continue;
    const style = doc.createElement("style");
    style.id = "oliv-estilos";
    style.textContent = ESTILOS_FORM;
    doc.head.appendChild(style);
  }
};

export const elegirInteres = (valor: "VIVE" | "INVIERTE") => {
  interesElegido = valor;
  aplicarInteres();
};

export const HubSpotForm = () => {
  const id = `hs-form-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    let cancelado = false;
    cargarScript()
      .then(() => {
        const contenedor = document.getElementById(id);
        if (cancelado || !contenedor || contenedor.childElementCount > 0) return;
        window.hbspt?.forms.create({
          region: REGION,
          portalId: PORTAL_ID,
          formId: FORM_ID,
          target: `#${id}`,
          onFormReady: () => {
            estilarFormulario(id);
            aplicarInteres();
          },
          onBeforeFormSubmit: aplicarInteres,
        });
      })
      .catch((e) => console.error(e));
    return () => {
      cancelado = true;
    };
  }, [id]);

  return <div id={id} />;
};
