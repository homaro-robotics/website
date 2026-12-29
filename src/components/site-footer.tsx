import Image from "next/image";
import { site } from "@/content/site";

// Height is fixed: the last section leaves exactly this much room (see page.tsx).
export function SiteFooter() {
  return (
    <footer className="h-28 border-t border-muted/15 bg-deep sm:h-20">
      <div className="mx-auto flex h-full max-w-7xl flex-wrap content-center items-center justify-between gap-x-8 gap-y-3 px-6 text-sm text-muted">
        <Image src="/brand/homaro-wordmark-white.svg" alt={site.name} width={93} height={25} className="-ml-[5px]" />
        <a href={`mailto:${site.contactEmail}`} className="hover:text-paper sm:order-last">{site.contactEmail}</a>
        <p className="max-sm:w-full">Homaro is a brand of Zylectra LLP</p>
      </div>
    </footer>
  );
}
