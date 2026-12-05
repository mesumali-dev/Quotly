"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { FiChevronDown, FiLogOut } from "react-icons/fi";

interface ProfileDropdownProps {
  user: {
    full_name: string;
    role_name: string;
    email?: string;
  } | null;
  logout: () => void;
}

export default function ProfileDropdown({ user, logout }: ProfileDropdownProps) {
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="relative">
      {/* Profile Button — matches navbar button style exactly */}
      <button onClick={() => setProfileOpen(!profileOpen)} className={`flex cursor-pointer items-center gap-2.5 rounded-xl py-1.5 pl-1.5 pr-3 transition-all duration-200 ${profileOpen ? "bg-primary/10" : "hover:bg-primary/5"}`}>
        {/* Avatar — matches navbar logo container */}
        <div className="relative w-8 h-8 bg-primary/10 rounded-xl overflow-hidden">
          <Image src="/user.jpg" alt="User Avatar" className="object-cover" fill />
        </div>
        <div className="hidden md:flex flex-col items-start text-left">
          <span className="text-xs font-bold text-brand-dark leading-tight tracking-wide truncate max-w-44" title={user?.full_name}>{user?.full_name || "User"}</span>
          <span className="text-[10px] text-gray-400 leading-tight font-medium tracking-wide">{user?.role_name || "Staff"}</span>
        </div>
        <FiChevronDown size={14} className={`hidden md:block text-gray-400 transition-all duration-200 ${profileOpen ? "rotate-180 text-primary" : "group-hover:text-primary"}`} />
      </button>

      {/* Dropdown — matches navbar border/shadow language */}
      {profileOpen && (
        <div className="absolute right-0 mt-2 w-52 bg-white border border-gray-100 rounded-xl shadow-lg py-1.5 z-50">
          {/* User Info Header */}
          <div className="px-4 py-3 border-b border-gray-100">
            <p className="text-xs font-bold text-brand-dark">{user?.full_name || "User"}</p>
            <p className="text-[10px] text-gray-400 mt-0.5">{user?.email || "user@email.com"}</p>
          </div>
          {/* Actions */}
          <div className="pt-1">
            <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-2 text-xs font-medium text-red-500 hover:bg-red-50 hover:text-red-600 transition-colors duration-150 cursor-pointer rounded-lg mx-auto">
              <FiLogOut size={14} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
