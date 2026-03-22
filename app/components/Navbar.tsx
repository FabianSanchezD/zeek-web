import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { label: "COMUNIDAD", href: "#comunidad" },
  { label: "RECURSOS", href: "#recursos" },
  { label: "EVENTOS", href: "#eventos" },
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 md:px-12 lg:px-16">
      <Link href="/" className="flex items-center">
        <Image
          src="/zeek navbar.png"
          alt="Zeek logo"
          width={160}
          height={40}
          priority
        />
      </Link>

      <ul className="hidden items-center gap-8 md:flex">
        {NAV_LINKS.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm font-medium tracking-widest text-white transition-colors hover:text-emerald-400"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
