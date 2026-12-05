"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { HomeIcon, EditIcon, UsersIcon, FileTextIcon, PlugIcon } from "@/components/common/ui/icons";

import SidebarItem from "./sections/SidebarItem";
import SidebarDropdown from "./sections/SidebarDropdown";

type SidebarProps = {
  isOpen?: boolean;
};

function Sidebar({ isOpen }: SidebarProps) {
  const pathname = usePathname();

  // Synchronize the sidebar open/closed state to the html element and manage parent pointer-events to prevent click-blocking when closed
  useEffect(() => {
    if (typeof window !== "undefined") {
      const asideElement = document.querySelector("aside");
      if (isOpen) {
        document.documentElement.classList.add("sidebar-expanded");
        if (asideElement) {
          asideElement.style.pointerEvents = "auto";
        }
      } else {
        document.documentElement.classList.remove("sidebar-expanded");
        if (asideElement) {
          asideElement.style.pointerEvents = "none";
        }
      }
    }
  }, [isOpen]);

  return (
    <nav className={`fixed left-0 top-0 z-50 h-screen max-h-screen w-60 transform bg-white border-r border-gray-100 transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? "translate-x-0" : "-translate-x-full"}`} aria-label="Sidebar Navigation">
      {/* Branding Logo Header */}
      <div className="flex items-center justify-center h-15 px-5 border-b border-gray-100 shrink-0">
        <Link href="/Dashboard" aria-label="Quotly Dashboard" className="flex items-center justify-center">
          <Image src="/logo.svg" alt="Quotly Logo" width={136} height={34} className="w-34 h-auto object-contain transition-transform duration-200 hover:scale-[1.03]" priority />
        </Link>
      </div>

      {/* Scrollable Menu Items */}
      <div className="flex-1 overflow-y-auto py-4 px-2">
        <div className="flex flex-col gap-2">
          {/* "Main" Category Label only for the Dashboard link */}
          <div className="flex flex-col gap-1 mb-1">
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">Main</p>
            <SidebarItem label="Dashboard" icon={HomeIcon} href="/Dashboard" isActive={pathname === "/Dashboard"} />
          </div>

          {/* Grouped Collapsible Dropdowns */}
          <SidebarDropdown
            label="Quotation"
            icon={FileTextIcon}
            items={[
              { label: "Add Quotation", href: "/AddQuotation" },
              { label: "Manage Quotations", href: "/ManageQuotations" },
            ]}
          />
          <SidebarDropdown
            label="Invoice"
            icon={FileTextIcon}
            items={[
              { label: "Add Invoice", href: "/AddInvoice" },
              { label: "Manage Invoices", href: "/ManageInvoices" },
            ]}
          />
          <SidebarDropdown
            label="Slip"
            icon={FileTextIcon}
            items={[
              { label: "Create Slip", href: "/AddSlip" },
              { label: "Manage Slips", href: "/ManageSlips" },
            ]}
          />
          <SidebarDropdown
            label="Clients"
            icon={UsersIcon}
            items={[
              { label: "Add Client", href: "/AddClient" },
              { label: "Manage Clients", href: "/ManageClients" },
            ]}
          />
          <SidebarDropdown
            label="Settings"
            icon={EditIcon}
            items={[
              { label: "Company Settings", href: "/CompanySettings" },
              { label: "Terms & Conditions", href: "/TermsConditions" },
            ]}
          />
          <div className="pt-2 mt-1 border-t border-gray-100 flex flex-col gap-1">
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">AI Plugin</p>
            <SidebarItem label="Connectors" icon={PlugIcon} href="/Connectors" isActive={pathname === "/Connectors"} />
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Sidebar;
