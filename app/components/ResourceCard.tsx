interface ResourceCardProps {
  title: string;
  description: string;
}

export default function ResourceCard({ title, description }: ResourceCardProps) {
  return (
    <div className="cursor-pointer rounded-2xl border border-emerald-500/50 bg-transparent px-8 py-6 transition-all duration-300 hover:border-emerald-400 hover:bg-emerald-500/10 hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]">
      <h3 className="text-xl font-bold text-white">{title}</h3>
      <p className="mt-1 text-sm text-zinc-400">{description}</p>
    </div>
  );
}
