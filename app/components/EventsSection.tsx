import EventCard from "./EventCard";

const EVENTS = [
  {
    title: "Blockchain After Office",
    description:
      "Un espacio relajado para conectar, conversar y compartir ideas sobre Web3 fuera del entorno formal.",
    imageSrc: "/event1.png",
    imageAlt: "Blockchain After Office event",
    showRegistro: true,
  },
  {
    title: "Stellar Summer Fridays",
    description:
      "Encuentros abiertos para aprender, conectar y construir comunidad alrededor del ecosistema Stellar.",
    imageSrc: "/event2.png",
    imageAlt: "Stellar Summer Fridays event",
    showRegistro: true,
  },
  {
    title: "Proximamente...",
    description:
      "Nuevos eventos y experiencias comunitarias est\u00e1n en camino. Mantente cerca.",
    showRegistro: false,
  },
];

export default function EventsSection() {
  return (
    <section id="eventos" className="w-full bg-[#0a0f0d] py-24">
      <div className="mx-auto max-w-7xl px-8 md:px-12 lg:px-16">
        {/* Header */}
        <div className="mb-12 flex items-end justify-between">
          <div>
            <h2 className="text-4xl font-bold italic text-white md:text-5xl">
              Eventos y encuentros
            </h2>
            <p className="mt-3 text-lg text-zinc-400">
              Espacios para aprender, conectar y construir en conjunto.
            </p>
          </div>

          <button className="hidden cursor-pointer rounded-full border border-emerald-500/50 bg-transparent px-6 py-2 text-sm font-semibold text-emerald-400 transition-all duration-300 hover:border-emerald-400 hover:bg-emerald-500/15 md:block">
            Ver m&aacute;s
          </button>
        </div>

        {/* Cards grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {EVENTS.map((event) => (
            <EventCard key={event.title} {...event} />
          ))}
        </div>
      </div>
    </section>
  );
}
