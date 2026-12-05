import { SearchIcon } from "@/components/common/ui/icons";

/**
 * Desktop search field in the navbar. Currently a static input — wire up
 * client interactivity inside a thin wrapper if/when a search action exists.
 */
export default function NavbarSearch() {
  return (
    <div className="hidden md:flex items-center ml-4">
      <div className="relative w-60 lg:w-80 group">
        <span className="absolute inset-y-0 left-3.5 flex items-center text-muted group-focus-within:text-primary transition-colors pointer-events-none">
          <SearchIcon size={16} />
        </span>
        <input type="search" placeholder="Search resources..." className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-md text-xs placeholder-muted hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/8 focus:border-primary/50 transition-all" />
      </div>
    </div>
  );
}
