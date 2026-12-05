import Image from "next/image";

/**
 * Quotly logo lockup shown only on mobile (sidebar carries it on desktop).
 * Pure server-renderable — no interactivity.
 */
export default function MobileLogo() {
  return (
    <div className="flex md:hidden items-center pr-2 group cursor-pointer" title="Quotly">
      <Image src="/logo.svg" alt="Quotly Logo" width={108} height={27} className="h-7 w-auto object-contain transition-transform group-hover:scale-105" priority />
    </div>
  );
}
