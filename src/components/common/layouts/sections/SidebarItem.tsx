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
      <div className={`group relative flex items-center gap-3 rounded-md mx-2 px-3 py-3 text-[12.5px] font-semibold transition-all duration-200 cursor-pointer tracking-widest ${isActive ? "bg-primary/10 text-primary" : "text-brand-dark/60 hover:bg-primary/5 hover:text-primary"}`}>
        {/* Icon (Rendered directly without background box container) */}
        <Icon size={18} className={`shrink-0 transition-colors duration-200 ${isActive ? "text-primary" : "text-gray-400 group-hover:text-primary"}`} />

        {/* Label */}
        <span className="tracking-wide">{label}</span>
      </div>
    </Link>
  );
}
