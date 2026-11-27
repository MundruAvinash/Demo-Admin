import {
  Menu,
  Search,
  Bell,
  ChevronRight,
  Command,
} from "lucide-react";

export default function Navbar({ onMenuClick }) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          className="text-slate-500 lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu size={20} />
        </button>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span>Apps</span>
          <ChevronRight size={13} />
          <span>Dashboards</span>
          <ChevronRight size={13} />
          <span className="font-semibold text-slate-700">Overview</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          className="hidden items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-xs text-slate-500 sm:flex"
        >
          <Search size={15} />
          <Command size={13} />
          <span>⌘K</span>
        </button>

        <button
          type="button"
          className="relative text-slate-500"
          aria-label="Notifications"
        >
          <Bell size={18} />
          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <img
          src="/admin-photo.png"
          alt="Admin profile"
          className="h-9 w-9 rounded-full border border-slate-200 object-cover"
        />
      </div>
    </header>
  );
}