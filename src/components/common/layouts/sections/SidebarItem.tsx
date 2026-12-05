import Link from "next/link";
import { ComponentType } from "react";

interface SidebarItemProps {
  label: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  href: string;
  isActive: boolean;
}

export default function SidebarItem({ label, icon: Icon, href, isActive }: SidebarItemProps) {
  return (
    <Link href={href}>
      <div className={`group relative flex items-center gap-3 rounded-lg mx-2 px-3 py-2.5 text-[12.5px] font-semibold transition-all duration-200 cursor-pointer ${isActive ? "bg-[#F95F07]/10 text-[#050403]" : "text-[#050403]/65 hover:bg-[#F95F07]/6 hover:text-[#050403]"}`}>
        {isActive && <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-[#F95F07]" />}
        {/* Icon (Rendered directly without background box container) */}
        <Icon size={18} className={`shrink-0 transition-colors duration-200 ${isActive ? "text-[#F95F07]" : "text-gray-400 group-hover:text-[#F95F07]"}`} />

        {/* Label */}
        <span className="tracking-wide">{label}</span>
      </div>
    </Link>
  );
}
