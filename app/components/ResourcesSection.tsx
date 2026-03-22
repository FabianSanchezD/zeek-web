import ResourceCard from "./ResourceCard";
import SocialLinks from "./SocialLinks";

const RESOURCES = [
  {
    title: "Talleres pr\u00e1cticos",
    description:
      "Sesiones para aprender haciendo, desde lo b\u00e1sico hasta lo aplicado.",
  },
  {
    title: "Material educativo",
    description:
      "Gu\u00edas, recursos y contenido curado para explorar Web3 a tu ritmo.",
  },
  {
    title: "Networking y comunidad",
    description:
      "Espacios para conectar con personas, ideas y proyectos.",
  },
  {
    title: "Oportunidades",
    description:
      "Difusi\u00f3n de programas, convocatorias y espacios para participar.",
  },
];

export default function ResourcesSection() {
  return (
    <section id="recursos" className="w-full bg-[#0a0f0d] py-24">
      <div className="mx-auto max-w-7xl px-8 md:px-12 lg:px-16">
        {/* Top: two-column layout */}
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Left column */}
          <div>
            <h2 className="text-4xl font-bold leading-tight text-white md:text-5xl">
              Recursos para
              <br />
              <span className="text-emerald-400">construir</span>
            </h2>
            <p className="mt-6 max-w-md text-lg text-zinc-400">
              Espacios, materiales y oportunidades para crecer dentro del
              ecosistema Web3.
            </p>
          </div>

          {/* Right column - resource cards */}
          <div className="flex flex-col gap-4">
            {RESOURCES.map((resource) => (
              <ResourceCard key={resource.title} {...resource} />
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="my-16 h-px w-full bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />

        {/* Social links */}
        <SocialLinks />
      </div>
    </section>
  );
}
