import Image from "next/image";
import { FiCheckCircle } from "react-icons/fi";

const HIGHLIGHTS = ["AI Quotations", "Smart Invoices", "Payment Slips"] as const;

// <======< Branding Left Side >======>
export default function BrandingSide() {
  return (
    <div className="relative hidden lg:flex lg:w-[50%] min-h-screen flex-col justify-between overflow-hidden bg-[#FAF9F7] border-r border-slate-200/70 p-12 xl:p-16 shrink-0">
      {/* Subtle Ambient Accent & Hairline Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(circle at 18% 20%, rgba(249, 95, 7, 0.09), transparent 45%), radial-gradient(circle at 85% 85%, rgba(5, 4, 3, 0.05), transparent 45%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(15, 23, 42, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Top Logo */}
      <div className="relative z-10">
        <Image
          src="/logo.svg"
          alt="Quotly Logo"
          width={168}
          height={42}
          className="w-42 h-auto object-contain"
          priority
        />
      </div>

      {/* Center Value Proposition */}
      <div className="relative z-10 max-w-md space-y-6">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F95F07]/10 border border-[#F95F07]/20 text-[11px] font-semibold text-[#F95F07] tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F95F07]" />
          AI Invoice Management System
        </span>

        <div className="space-y-3">
          <h1 className="text-4xl xl:text-[42px] font-bold tracking-tight leading-[1.12] text-[#050403]">
            Smart Invoicing.
            <span className="block text-[#F95F07] mt-1">Built for Speed.</span>
          </h1>
          <p className="text-sm text-gray-600 leading-relaxed max-w-sm">
            Create quotations, convert invoices, and track client payments in one clean workspace.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          {HIGHLIGHTS.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200/80 text-xs font-semibold text-[#050403] shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
            >
              <FiCheckCircle className="w-3.5 h-3.5 text-[#F95F07] shrink-0" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Minimal Footer */}
      <div className="relative z-10 flex items-center justify-between text-xs text-gray-400 font-medium">
        <span>Quotly Workspace</span>
        <span>Fast · Accurate · Paperless</span>
      </div>
    </div>
  );
}
