"use client";

import ProfileDropdown from "./sections/ProfileDropdown";
import MobileLogo from "./sections/MobileLogo";
import NavbarSearch from "./sections/NavbarSearch";
import NavbarNotifications from "./sections/NavbarNotifications";
import { logoutAction } from "@/app/actions/auth";
import { MenuIcon } from "@/components/common/ui/icons";

type NavbarProps = {
  toggleSidebar?: () => void;
};

const Navbar = ({ toggleSidebar }: NavbarProps) => {
  const handleLogout = async () => {
    try {
      const res = await logoutAction();

      if (res.success) {
        window.location.href = "/";
      } else {
        console.error("Logout failed");
      }
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <nav className="sticky top-0 z-40 w-full bg-white border-b border-gray-100 pl-4 pr-4 md:pl-6 md:pr-6 transition-[padding-left] duration-300 ease-in-out in-[.sidebar-expanded]:md:pl-66">
      <div className="flex items-center justify-between h-15">
        {/* Left Section */}
        <div className="flex items-center gap-4 shrink-0">
          {/* Mobile Menu Button */}
          <button className="md:hidden cursor-pointer p-2 hover:bg-gray-50 rounded-lg transition-colors" onClick={toggleSidebar}>
            <MenuIcon size={22} className="text-brand-dark" />
          </button>

          <MobileLogo />

          {/* Sidebar Toggle for Desktop */}
          <button className="hidden md:flex items-center justify-center w-10 h-10 rounded-xl hover:bg-primary/10 text-brand-dark hover:text-primary transition-all cursor-pointer" onClick={toggleSidebar}>
            <MenuIcon size={20} />
          </button>

          {/* Light vertical separator line (Desktop only) */}
          <div className="hidden md:block w-px h-6 bg-muted/15 ml-2 mr-3" />

          <NavbarSearch />
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4 shrink-0">
          <NavbarNotifications />

          <div className="h-8 w-px bg-gray-200 hidden md:block mx-1"></div>

          <ProfileDropdown
            user={{
              full_name: "AL Jabal Technical Services",
              role_name: "Administrator",
              email: "info@aljabaltech.com",
            }}
            logout={handleLogout}
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
