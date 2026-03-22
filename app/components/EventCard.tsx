import Image from "next/image";

interface EventCardProps {
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  showRegistro?: boolean;
}

export default function EventCard({
  title,
  description,
  imageSrc,
  imageAlt,
  showRegistro = true,
}: EventCardProps) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-emerald-500/50">
      {/* Image area */}
      {imageSrc ? (
        <div className="relative h-64 w-full overflow-hidden border-b border-emerald-500/50">
          <Image
            src={imageSrc}
            alt={imageAlt || title}
            fill
            className="object-cover"
          />
        </div>
      ) : (
        <div className="relative flex h-64 items-center justify-center border-b border-emerald-500/50 bg-[#0d1a14]">
          {/* Dotted pattern placeholder */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />
        </div>
      )}

      {/* Info area */}
      <div className="flex flex-1 flex-col justify-between bg-[#0a0f0d] p-6">
        <div>
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <div className="my-3 h-px w-full bg-emerald-500/30" />
          <p className="text-sm leading-relaxed text-zinc-400">{description}</p>
        </div>

        {showRegistro && (
          <button className="mt-6 w-full cursor-pointer rounded-lg border border-emerald-500/50 bg-transparent px-6 py-2 text-sm font-semibold text-white transition-all duration-300 hover:border-emerald-400 hover:bg-emerald-500/15 hover:text-emerald-400">
            Registro
          </button>
        )}
      </div>
    </div>
  );
}
