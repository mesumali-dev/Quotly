"use client";

import { useState } from "react";
import Navbar from "@/components/common/layouts/Navbar";
import Sidebar from "@/components/common/layouts/Sidebar";

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => typeof window !== "undefined" && window.innerWidth >= 768);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar toggleSidebar={() => setIsSidebarOpen((prev) => !prev)} />

      <div className="flex flex-1 relative">
        {isSidebarOpen && <div className="fixed inset-0 bg-black/40 z-30 md:hidden" onClick={() => setIsSidebarOpen(false)} />}

        <aside className={`fixed z-40 inset-y-0 left-0 w-[240px] transition-transform duration-300 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}>
          <Sidebar isOpen={isSidebarOpen} />
        </aside>

        <main className={`flex-1 min-w-0 transition-all duration-300 p-1 ${isSidebarOpen ? "md:ml-[240px]" : "ml-0"}`}>{children}</main>
      </div>
    </div>
  );
}
