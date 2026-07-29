import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import styles from "./astrologia.module.css";

export const metadata: Metadata = {
  title: "Alexandra Loayza | Astrología",
  description:
    "Acompañándote a través de la astrología como una herramienta de autoconocimiento y comprensión de tus procesos personales.",
};

const WHATSAPP_NUMBER = "51965252860";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hola Alexandra, me gustaría agendar una sesión"
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

const STAGGER_STEP = 0.1;

function Section({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`px-6 py-16 sm:px-10 sm:py-20 lg:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-5xl">{children}</div>
    </section>
  );
}

// Entrance animation that plays automatically on mount via pure CSS
// (see astrologia.module.css). It never depends on scroll position or an
// IntersectionObserver, so it cannot get stuck hiding content on mobile
// browsers where a scroll-triggered reveal fails to fire.
function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const style = { "--fade-delay": `${delay}s` } as CSSProperties;
  return (
    <div className={`${styles.fadeUp} ${className}`} style={style}>
      {children}
    </div>
  );
}

function GoldCheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5 flex-none text-[#C5A059]"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M8 12.5l2.5 2.5L16 9.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GoldDotIcon() {
  return (
    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[#C5A059]" aria-hidden="true" />
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7 text-[#C5A059]" aria-hidden="true">
      <path
        d="M18.5 13A7.5 7.5 0 1 1 11 5.5a6 6 0 0 0 7.5 7.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7 text-[#C5A059]" aria-hidden="true">
      <path
        d="M12 4l1.7 4.9L18.5 10.5l-4.8 1.6L12 17l-1.7-4.9L5.5 10.5l4.8-1.6L12 4Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7 text-[#C5A059]" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M12 2.5v2.6M12 18.9v2.6M4.1 4.1l1.9 1.9M18 18l1.9 1.9M2.5 12h2.6M18.9 12h2.6M4.1 19.9l1.9-1.9M18 6l1.9-1.9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function RingsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7 text-[#C5A059]" aria-hidden="true">
      <circle cx="9" cy="12" r="6" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="15" cy="12" r="6" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 flex-none text-[#C5A059]" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M12 7.5V12l3 2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ZodiacWheel({ className = "" }: { className?: string }) {
  const spokes = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6);

  return (
    <svg
      viewBox="0 0 400 400"
      aria-hidden="true"
      className={`pointer-events-none absolute left-1/2 top-1/2 h-[140vw] w-[140vw] max-h-[820px] max-w-[820px] -translate-x-1/2 -translate-y-1/2 animate-[spin_90s_linear_infinite] motion-reduce:animate-none sm:h-[720px] sm:w-[720px] ${className}`}
    >
      <circle cx="200" cy="200" r="190" stroke="var(--color-emerald-900, #064e3b)" strokeWidth="1" fill="none" />
      <circle cx="200" cy="200" r="150" stroke="var(--color-emerald-900, #064e3b)" strokeWidth="1" fill="none" />
      <circle cx="200" cy="200" r="110" stroke="var(--color-emerald-900, #064e3b)" strokeWidth="1" fill="none" />
      {spokes.map((angle, i) => {
        const x1 = 200 + 110 * Math.cos(angle);
        const y1 = 200 + 110 * Math.sin(angle);
        const x2 = 200 + 190 * Math.cos(angle);
        const y2 = 200 + 190 * Math.sin(angle);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="var(--color-emerald-900, #064e3b)"
            strokeWidth="1"
          />
        );
      })}
      {spokes.map((angle, i) => {
        const x = 200 + 150 * Math.cos(angle);
        const y = 200 + 150 * Math.sin(angle);
        return <circle key={`dot-${i}`} cx={x} cy={y} r="3.5" fill="#C5A059" />;
      })}
    </svg>
  );
}

const QUE_ESPERAR = [
  "Espacio de escucha y respeto.",
  "Interpretación personalizada de tu carta.",
  "Explicación clara de tus temas principales.",
  "Tiempo para resolver tus preguntas.",
];

const QUE_NO_ES = [
  "No reemplaza atención médica, psicológica ni legal.",
  "No ofrece certezas absolutas sobre el futuro.",
  "Busca orientar y favorecer la reflexión.",
];

const SERVICIOS = [
  {
    icon: <MoonIcon />,
    nombre: "Carta Natal de Niños",
    precio: "S/ 90",
    duracion: "1 hora",
    descripcion:
      "El objetivo principal es ayudarte a comprender y conocer a tus hijos, descubriendo el porqué de sus acciones, reacciones y necesidades emocionales; con el tiempo el autoconocimiento se convierte en una herramienta que les permitirá tomar decisiones conscientes, regular las emociones y construir relaciones sanas enfrentando los retos de la vida con mayor seguridad.",
  },
  {
    icon: <SparkleIcon />,
    nombre: "Carta Natal de Adultos",
    precio: "S/ 110",
    duracion: "1 hora",
    descripcion:
      "El sentido de la lectura de tu carta natal es ver tu mapa personal, que funciona como una guía para ayudarte a descubrirte más a ti mismo, entendiendo cuáles son tus mayores potenciales y talentos, así como tus mayores desafíos en esta vida y qué hacer para superarlos.",
  },
  {
    icon: <SunIcon />,
    nombre: "Revolución Solar",
    precio: "S/ 110",
    duracion: "1 hora",
    descripcion:
      "La carta de revolución solar se calcula desde el día en el que el Sol vuelve a la posición que tenía cuando nacimos (tu retorno solar), funcionando como una guía anual que permite entender cuáles son las energías que estarán activas o pedirán más atención a lo largo de un año.",
  },
  {
    icon: <RingsIcon />,
    nombre: "Compatibilidad de Pareja",
    precio: "S/ 130",
    duracion: "1 hora",
    descripcion:
      "El sentido de la sesión es ayudar a las parejas a entender cuál es el propósito del vínculo, si se trata de un vínculo kármico de vidas pasadas con temas pendientes, cómo funciona la dinámica como relación, cómo mejorarla y hacerla más sana, aumentar la comunicación y comprenderse para crecer y evolucionar.",
  },
];

const MODALIDAD_INCLUYE = [
  {
    titulo: "Modalidad",
    descripcion:
      "Duración: 1 hora por sesión online (vía Zoom / Google Meet).",
  },
  {
    titulo: "Incluye",
    descripcion:
      "Informe detallado en formato PDF para lectura y reflexión posterior.",
  },
  {
    titulo: "Requisito indispensable",
    descripcion: "Fecha, hora exacta y lugar de nacimiento.",
  },
];

const POLITICAS = [
  "Reserva confirmada únicamente con el pago.",
  "Reprogramaciones con 24h de anticipación.",
  "Puntualidad: la sesión finaliza a la hora agendada.",
  "1 duda breve de seguimiento post-sesión (24h).",
  "No hay devoluciones.",
];

const DATOS_NECESARIOS = [
  "Nombre completo",
  "Fecha de nacimiento",
  "Hora exacta de nacimiento",
  "Ciudad / País de nacimiento",
  "Motivo principal de la consulta",
];

const FORMAS_PAGO = ["Yape", "Plin", "Transferencia bancaria"];

export default function AstrologiaPage() {
  return (
    <main className="bg-stone-50">
      {/* Hero */}
      <Section className="pt-20 sm:pt-28 lg:pt-32">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="hero-fade-in hero-fade-in-1 text-4xl font-semibold tracking-tight text-emerald-950 sm:text-5xl lg:text-6xl">
            Alexandra Loayza | Astrología
          </h1>
          <p className="hero-fade-in hero-fade-in-2 mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-green-800 sm:text-xl">
            Acompañándote a través de la astrología como una herramienta de
            autoconocimiento y comprensión de tus procesos personales.
          </p>
          <div className="hero-fade-in hero-fade-in-3 mx-auto mt-10 max-w-xl rounded-2xl border border-amber-300/70 bg-white/60 px-6 py-5">
            <p className="text-base leading-relaxed text-emerald-950">
              ¡Bienvenido(a)! Gracias por confiar en este espacio. Cada
              consulta es personalizada y preparada especialmente para ti.
            </p>
          </div>
          <div className="hero-fade-in hero-fade-in-4 mt-10">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-emerald-950 px-8 py-4 text-base font-medium !text-stone-50 shadow-sm transition-colors hover:bg-green-900"
            >
              Agendar sesión por WhatsApp
            </a>
          </div>
        </div>
      </Section>

      {/* ¿Cómo trabajo? */}
      <Section id="como-trabajo">
        <FadeUp>
          <h2 className="text-center text-3xl font-semibold text-emerald-950 sm:text-4xl">
            ¿Cómo trabajo?
          </h2>
        </FadeUp>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          <FadeUp delay={STAGGER_STEP}>
            <div className="rounded-2xl border border-amber-300/60 bg-white/60 p-7">
              <h3 className="text-lg font-semibold text-emerald-950">
                Qué esperar
              </h3>
              <ul className="mt-5 space-y-4">
                {QUE_ESPERAR.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <GoldCheckIcon />
                    <span className="text-green-900">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>

          <FadeUp delay={STAGGER_STEP * 2}>
            <div className="rounded-2xl border border-amber-300/60 bg-white/60 p-7">
              <h3 className="text-lg font-semibold text-emerald-950">
                Qué NO es
              </h3>
              <ul className="mt-5 space-y-4">
                {QUE_NO_ES.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <GoldDotIcon />
                    <span className="text-green-900">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>
        </div>
      </Section>

      {/* Servicios */}
      <Section id="servicios" className="relative overflow-hidden bg-amber-50/40">
        <ZodiacWheel className="opacity-5" />

        <div className="relative">
          <FadeUp>
            <h2 className="text-center text-3xl font-semibold text-emerald-950 sm:text-4xl">
              Servicios
            </h2>
          </FadeUp>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {SERVICIOS.map((servicio, index) => (
              <FadeUp key={servicio.nombre} delay={STAGGER_STEP * (index + 1)}>
                <div className="rounded-2xl border border-amber-300/70 bg-stone-100 p-7 transition-shadow hover:shadow-md">
                  <div className="flex items-start justify-between gap-4">
                    {servicio.icon}
                    <span className="rounded-full border border-amber-400 px-3 py-1 text-sm font-semibold text-[#9c7a2e]">
                      {servicio.precio}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-emerald-950">
                    {servicio.nombre}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-green-800">
                    {servicio.descripcion}
                  </p>
                  <div className="mt-4 flex items-center gap-2 border-t border-amber-300/50 pt-4 text-xs font-medium uppercase tracking-wide text-emerald-900/70">
                    <ClockIcon />
                    Duración: {servicio.duracion} de sesión
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </Section>

      {/* Modalidad e Incluye */}
      <Section id="modalidad-e-incluye">
        <FadeUp>
          <h2 className="text-center text-3xl font-semibold text-emerald-950 sm:text-4xl">
            Modalidad e Incluye
          </h2>
        </FadeUp>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {MODALIDAD_INCLUYE.map((item, index) => (
            <FadeUp key={item.titulo} delay={STAGGER_STEP * (index + 1)}>
              <div className="rounded-2xl border border-amber-300/60 bg-white/60 p-7">
                <h3 className="text-lg font-semibold text-emerald-950">
                  {item.titulo}
                </h3>
                <p className="mt-3 text-green-900">{item.descripcion}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </Section>

      {/* Cita destacada */}
      <Section className="text-center">
        <FadeUp>
          <div className="mx-auto max-w-2xl">
            <span className="mx-auto block h-px w-16 bg-amber-400" />
            <blockquote className="mt-6 text-2xl font-medium italic leading-snug text-emerald-950 sm:text-3xl">
              &ldquo;El autoconocimiento es el viaje interno de descubrir
              quién eres realmente&rdquo;
            </blockquote>
            <span className="mx-auto mt-6 block h-px w-16 bg-amber-400" />
          </div>
        </FadeUp>
      </Section>

      {/* Políticas y Requisitos */}
      <Section id="politicas-y-requisitos" className="bg-amber-50/40">
        <FadeUp>
          <h2 className="text-center text-3xl font-semibold text-emerald-950 sm:text-4xl">
            Políticas y Requisitos
          </h2>
        </FadeUp>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          <FadeUp delay={STAGGER_STEP}>
            <div className="rounded-2xl border border-amber-300/70 bg-stone-100 p-7">
              <h3 className="text-lg font-semibold text-emerald-950">
                Políticas
              </h3>
              <ul className="mt-4 space-y-3">
                {POLITICAS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <GoldDotIcon />
                    <span className="text-sm text-green-900">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>

          <FadeUp delay={STAGGER_STEP * 2}>
            <div className="rounded-2xl border border-amber-300/70 bg-stone-100 p-7">
              <h3 className="text-lg font-semibold text-emerald-950">
                Datos necesarios
              </h3>
              <ul className="mt-4 space-y-3">
                {DATOS_NECESARIOS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <GoldDotIcon />
                    <span className="text-sm text-green-900">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>

          <FadeUp delay={STAGGER_STEP * 3}>
            <div className="rounded-2xl border border-amber-300/70 bg-stone-100 p-7">
              <h3 className="text-lg font-semibold text-emerald-950">
                Formas de pago
              </h3>
              <ul className="mt-4 space-y-3">
                {FORMAS_PAGO.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <GoldDotIcon />
                    <span className="text-sm text-green-900">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>
        </div>
      </Section>

      {/* CTA final */}
      <Section id="agendar" className="pb-24 text-center sm:pb-28">
        <FadeUp>
          <h2 className="text-3xl font-semibold text-emerald-950 sm:text-4xl">
            ¿Lista o listo para tu sesión?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-green-800">
            Escríbeme por WhatsApp para coordinar fecha, hora y resolver
            cualquier duda antes de tu consulta.
          </p>
          <div className="mt-8">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-emerald-950 px-8 py-4 text-base font-medium !text-stone-50 shadow-sm transition-colors hover:bg-green-900"
            >
              Agendar sesión por WhatsApp
            </a>
          </div>
        </FadeUp>
      </Section>
    </main>
  );
}
