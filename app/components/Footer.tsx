import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-white/10 bg-[#080c0a] py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-8 md:flex-row md:items-end md:justify-between md:px-12 lg:px-16">
        <div>
          <Image
            src="/zeek navbar.png"
            alt="Zeek logo"
            width={120}
            height={30}
          />
          <p className="mt-4 text-sm text-zinc-500">
            Comunidad Web3 enfocada en aprender haciendo y construir en conjunto.
          </p>
        </div>

        <p className="text-sm text-zinc-500">
          &copy; {year} ZEEK &mdash; Built in Costa Rica
        </p>
      </div>
    </footer>
  );
}
