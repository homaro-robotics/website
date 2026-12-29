import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/content/site";
import { Waitlist } from "./waitlist";

export function SiteHeader() {
  return (
    <header>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6">
        <Link href="/" aria-label={site.name}>
          <Image src="/brand/homaro-wordmark-white.svg" alt={site.name} width={119} height={32} priority className="-ml-1.5" />
        </Link>
        <nav className="flex items-center gap-6 text-[15px]">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hidden hover:underline sm:inline">{item.label}</Link>
          ))}
          <Waitlist size="sm" />
        </nav>
      </div>
    </header>
  );
}
