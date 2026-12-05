import Image from "next/image";

/**
 * AL Jabal Technical Services logo lockup shown only on mobile (sidebar carries it on desktop).
 * Pure server-renderable — no interactivity.
 */
export default function MobileLogo() {
  return (
    <div className="flex md:hidden items-center gap-2.5 pr-6 group cursor-pointer" title="AL Jabal Technical Services">
      <div className="relative w-8 h-8 bg-primary/10 rounded-xl flex items-center justify-center border border-primary/20 transition-transform group-hover:scale-105">
        <Image src="/logo.svg" alt="AL Jabal Technical Services Logo" width={22} height={22} className="object-contain" />
      </div>
      <div className="flex flex-col leading-tight">
        <h1 className="text-xs font-bold text-brand-dark tracking-wide whitespace-nowrap">
          AL JABAL{" "}
          <span className="text-primary text-[10px] font-black sm:hidden">TECH</span>
          <span className="text-primary text-[10px] font-black hidden sm:inline">TECHNICAL SERVICES</span>
        </h1>
      </div>
    </div>
  );
}
