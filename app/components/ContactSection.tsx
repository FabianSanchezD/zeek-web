"use client";

export default function ContactSection() {
  return (
    <section className="w-full bg-[#0a0f0d] py-24">
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-8 md:grid-cols-2 md:px-12 lg:px-16">
        {/* Left column */}
        <div className="flex flex-col justify-center">
          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Cont&aacute;ctanos
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-zinc-400">
            Para colaboraciones, talleres, alianzas o patrocinio, pod&eacute;s
            contactarnos por este formulario. Estamos construyendo comunidad y
            nos encanta sumar aliados.
          </p>
        </div>

        {/* Right column - Form */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col gap-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Nombre"
            className="rounded-xl border border-emerald-500/50 bg-transparent px-6 py-4 text-emerald-400 placeholder-emerald-500/60 outline-none transition-colors focus:border-emerald-400"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="rounded-xl border border-emerald-500/50 bg-transparent px-6 py-4 text-emerald-400 placeholder-emerald-500/60 outline-none transition-colors focus:border-emerald-400"
          />
          <textarea
            name="comment"
            placeholder="..."
            rows={8}
            className="resize-none rounded-xl border border-emerald-500/50 bg-transparent px-6 py-4 text-emerald-400 placeholder-emerald-500/60 outline-none transition-colors focus:border-emerald-400"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              className="cursor-pointer rounded-full border border-emerald-500/50 bg-transparent px-8 py-2 text-sm font-semibold text-emerald-400 transition-all duration-300 hover:border-emerald-400 hover:bg-emerald-500/15"
            >
              Enviar
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
