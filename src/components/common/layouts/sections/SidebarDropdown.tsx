"use client";

import { useState, ComponentType } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDownIcon, ChevronRightIcon } from "@/components/common/ui/icons";

interface DropdownItem {
  label: string;
  href: string;
}

interface SidebarDropdownProps {
  label: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  items: DropdownItem[];
}

export default function SidebarDropdown({ label, icon: Icon, items }: SidebarDropdownProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="flex flex-col gap-0.5">
      {/* Header Element to Toggle Dropdown */}
      <button onClick={() => setIsOpen(!isOpen)} className="group flex items-center justify-between gap-3 rounded-md mx-2 px-3 py-2 text-[12.5px] font-semibold text-brand-dark/70 hover:bg-gray-100/80 hover:text-primary transition-all duration-200 cursor-pointer w-[calc(100%-16px)] text-left">
        <div className="flex items-center gap-3">
          <Icon size={18} className="shrink-0 text-muted group-hover:text-primary transition-colors" />
          <span className="tracking-wide">{label}</span>
        </div>
        {isOpen ? <ChevronDownIcon size={14} className="text-muted group-hover:text-primary transition-all duration-200" /> : <ChevronRightIcon size={14} className="text-muted group-hover:text-primary transition-all duration-200" />}
      </button>

      {/* Sub-Items List */}
      {isOpen && (
        <div className="flex flex-col gap-0.5 border-l border-muted/15 ml-[29px] pl-3.5 mr-2 mt-0.5">
          {items.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.label} href={item.href}>
                <div className={`group flex items-center gap-2 rounded-md px-3 py-1.5 text-[11.5px] font-medium transition-all duration-200 cursor-pointer tracking-wider ${isActive ? "bg-primary/10 text-primary" : "text-muted hover:bg-primary/5 hover:text-primary"}`}>
                  <span className={`w-1 h-1 rounded-full shrink-0 transition-colors duration-200 ${isActive ? "bg-primary" : "bg-muted/40 group-hover:bg-primary/50"}`} />
                  <span>{item.label}</span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
