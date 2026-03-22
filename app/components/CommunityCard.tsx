import Image from "next/image";

interface CommunityCardProps {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export default function CommunityCard({
  title,
  description,
  imageSrc,
  imageAlt,
}: CommunityCardProps) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-emerald-500/60 bg-gradient-to-b from-[#0d1a14] to-[#0a1210] p-6">
      <h3 className="mb-4 text-xl font-bold text-white">{title}</h3>

      <div className="relative w-full overflow-hidden rounded-xl">
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={400}
          height={300}
          className="h-56 w-full object-cover grayscale"
        />
        <div className="pointer-events-none absolute inset-0 bg-blue-500/50 mix-blend-screen" />
      </div>

      <p className="mt-4 text-center text-sm leading-relaxed text-zinc-400">
        {description}
      </p>
    </div>
  );
}
