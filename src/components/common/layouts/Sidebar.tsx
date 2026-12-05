"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import Image from "next/image";
import { HomeIcon, FilePlusIcon, EditIcon, UserPlusIcon, UsersIcon, FileTextIcon } from "@/components/common/ui/icons";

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
      <div className="flex flex-col items-center justify-center pt-8 pb-6 border-b border-gray-100 shrink-0">
        <Image src="/logo.svg" alt="AL Jabal Technical Services Logo" width={150} height={150} className="object-contain transition-transform hover:scale-105" priority />

      </div>

      {/* Scrollable Menu Items */}
      <div className="flex-1 overflow-y-auto py-5 px-2">
        <div className="flex flex-col gap-2">
          {/* "Main" Category Label only for the Dashboard link */}
          <div className="flex flex-col gap-1 mb-2">
            <p className="px-3 text-[11.5px] font-medium uppercase text-gray-400">Main</p>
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
            label="Purchase Order"
            icon={FilePlusIcon}
            items={[
              { label: "Create PO", href: "/AddPurchaseOrder" },
              { label: "Manage POs", href: "/ManagePurchaseOrders" },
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
        </div>
      </div>
    </nav>
  );
}

export default Sidebar;
