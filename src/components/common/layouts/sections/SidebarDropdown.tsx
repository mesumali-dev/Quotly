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
  const hasActiveChild = items.some((item) => pathname === item.href);

  return (
    <div className="flex flex-col gap-0.5">
      {/* Header Element to Toggle Dropdown */}
      <button onClick={() => setIsOpen(!isOpen)} className={`group flex items-center justify-between gap-3 rounded-lg mx-2 px-3 py-2 text-[12.5px] font-semibold transition-all duration-200 cursor-pointer w-[calc(100%-16px)] text-left ${hasActiveChild ? "text-[#050403]" : "text-[#050403]/70 hover:bg-gray-100/80 hover:text-[#050403]"}`}>
        <div className="flex items-center gap-3">
          <Icon size={18} className={`shrink-0 transition-colors ${hasActiveChild ? "text-[#F95F07]" : "text-gray-400 group-hover:text-[#F95F07]"}`} />
          <span className="tracking-wide">{label}</span>
        </div>
        {isOpen ? <ChevronDownIcon size={14} className="text-gray-400 group-hover:text-[#F95F07] transition-all duration-200" /> : <ChevronRightIcon size={14} className="text-gray-400 group-hover:text-[#F95F07] transition-all duration-200" />}
      </button>

      {/* Sub-Items List */}
      {isOpen && (
        <div className="flex flex-col gap-0.5 border-l border-gray-200/80 ml-[29px] pl-3.5 mr-2 mt-0.5">
          {items.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.label} href={item.href}>
                <div className={`group flex items-center gap-2 rounded-md px-3 py-1.5 text-[11.5px] transition-all duration-200 cursor-pointer tracking-wide ${isActive ? "bg-[#F95F07]/10 text-[#050403] font-semibold" : "font-medium text-gray-500 hover:bg-[#F95F07]/6 hover:text-[#050403]"}`}>
                  <span className={`rounded-full shrink-0 transition-colors duration-200 ${isActive ? "w-1.5 h-1.5 bg-[#F95F07]" : "w-1 h-1 bg-gray-300 group-hover:bg-[#F95F07]/70"}`} />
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
