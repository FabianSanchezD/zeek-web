import CommunityCard from "./CommunityCard";

const CARDS = [
  {
    title: "Aprender haciendo",
    description:
      "Talleres, charlas y recursos para entender Web3 desde la pr\u00e1ctica.",
    imageSrc: "/people1.png",
    imageAlt: "Persona aprendiendo con tecnolog\u00eda",
  },
  {
    title: "Construir en conjunto",
    description:
      "Espacios para crear proyectos, experimentar y colaborar con otros builders.",
    imageSrc: "/people2.png",
    imageAlt: "Personas construyendo proyectos juntas",
  },
  {
    title: "Conectar en comunidad",
    description:
      "Personas, ideas y oportunidades que nacen de la colaboraci\u00f3n.",
    imageSrc: "/people3.png",
    imageAlt: "Comunidad de builders conectando",
  },
];

export default function CommunitySection() {
  return (
    <section id="comunidad" className="w-full bg-[#0a0f0d] py-24">
      <div className="mx-auto max-w-7xl px-8 md:px-12 lg:px-16">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Creciendo en comunidad
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-zinc-400">
            ZEEK es un espacio donde aprender, construir y conectar sucede en
            conjunto, desde el primer d&iacute;a.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {CARDS.map((card) => (
            <CommunityCard key={card.title} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
}
