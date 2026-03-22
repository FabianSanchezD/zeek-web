import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#0a0f0d]">
      {/* Background gradient effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-0 h-[600px] w-[600px] -translate-x-1/3 -translate-y-1/4 rounded-full bg-emerald-900/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] translate-x-1/4 translate-y-1/4 rounded-full bg-emerald-900/10 blur-[100px]" />
      </div>

      {/* Glow logo - positioned behind text on mobile, beside on desktop */}
      <div className="pointer-events-none absolute right-0 top-1/2 z-0 -translate-y-1/2 opacity-30 md:opacity-100">
        <div className="relative h-[400px] w-[400px] md:h-[500px] md:w-[500px] lg:h-[600px] lg:w-[600px]">
          <Image
            src="/zeek glow.png"
            alt="Zeek glowing logo"
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-8 md:px-12 lg:px-16">
        {/* Left column - Text */}
        <div className="max-w-xl py-32">
          <h1 className="text-5xl font-bold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
            Donde los{" "}
            <span className="text-emerald-400">builders</span>
            <br />
            aprenden y construyen.
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-zinc-400">
            Educaci&oacute;n pr&aacute;ctica, comunidad y oportunidades reales
            desde Costa Rica para Centroam&eacute;rica.
          </p>

          <a
            href="https://chat.whatsapp.com/DD9aCaSvCDEI7avYGZNVby?mode=gi_t"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-md bg-emerald-500 px-8 py-3 text-lg font-bold uppercase tracking-wider text-black transition-all hover:bg-emerald-400 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
          >
            &Uacute;nete
          </a>
        </div>
      </div>
    </section>
  );
}
