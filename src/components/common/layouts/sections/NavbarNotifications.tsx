import { BellIcon } from "@/components/common/ui/icons";

/**
 * Bell icon with unread-indicator dot. Becomes a client component when wired
 * to a notifications popover; for now it's a passive marker (server-safe).
 */
export default function NavbarNotifications() {
  return (
    <button className="relative p-2.5 rounded-xl hover:bg-primary/10 text-gray-500 hover:text-primary transition-all hidden md:flex cursor-pointer">
      <BellIcon size={20} />
      <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-primary border-2 border-white rounded-full"></span>
    </button>
  );
}
