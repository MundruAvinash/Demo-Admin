import {
  LayoutDashboard,
  ShoppingBag,
  Inbox,
  Folder,
  Store,
  MessageCircle,
  FileText,
  Calendar,
  ChevronDown,
  ChevronLeft,
  Settings,
  X,
} from "lucide-react";

const menuItems = [
  {
    section: "GENERAL REPORTS",
    items: [
      { name: "Dashboards", icon: LayoutDashboard, count: "4" },
      { name: "E-Commerce", icon: ShoppingBag, count: "2" },
    ],
  },
  {
    section: "APPS",
    items: [
      { name: "Inbox", icon: Inbox },
      { name: "File Manager", icon: Folder, count: "5" },
      { name: "Point of Sale", icon: Store },
      { name: "Chat", icon: MessageCircle, count: "3" },
      { name: "Post", icon: FileText },
      { name: "Calendar", icon: Calendar },
    ],
  },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[240px]
          flex-col overflow-y-auto bg-gradient-to-b
          from-blue-900 via-blue-800 to-indigo-900 text-white
          transition-transform duration-300
          lg:static lg:translate-x-0
          ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Logo */}
        <div className="flex h-16 items-center justify-between px-5">
          <div className="flex items-center gap-2">
            <LayoutDashboard size={22} />

            <span className="text-sm font-bold">
              Midone Rubick
            </span>
          </div>

          <button
            onClick={onClose}
            className="rounded-md p-1 hover:bg-white/10 lg:hidden"
          >
            <X size={18} />
          </button>

          <button className="hidden rounded-md p-1 hover:bg-white/10 lg:block">
            <ChevronLeft size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-6 px-3 py-5">
          {menuItems.map((section) => (
            <div key={section.section}>
              <p className="mb-3 px-3 text-[10px] font-semibold
                tracking-wider text-blue-200/70">
                {section.section}
              </p>

              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.name}
                      className={`flex w-full items-center gap-3
                        rounded-lg px-3 py-3 text-left text-sm
                        transition hover:bg-white/10
                        ${
                          item.name === "Dashboards"
                            ? "bg-white text-blue-900 shadow-md"
                            : "text-blue-100"
                        }`}
                    >
                      <Icon size={17} />

                      <span className="flex-1">
                        {item.name}
                      </span>

                      {item.count && (
                        <span className={`rounded-full px-2 py-0.5 text-xs
                          ${
                            item.name === "Dashboards"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-white/10 text-white"
                          }`}>
                          {item.count}
                        </span>
                      )}

                      {item.name === "Dashboards" && (
                        <ChevronDown size={14} />
                      )}
                    </button>
                  );
                })}

                {/* Dashboard submenu */}
                {section.section === "GENERAL REPORTS" && (
                  <div className="ml-2 space-y-1 rounded-xl
                    border border-white/10 bg-white/10 p-2">
                    {["Overview 1", "Overview 2", "Overview 3", "Overview 4"].map(
                      (name, index) => (
                        <button
                          key={name}
                          className={`flex w-full items-center gap-3
                            rounded-lg px-3 py-2.5 text-left text-xs
                            ${
                              index === 0
                                ? "bg-blue-500/30 text-white"
                                : "text-blue-100 hover:bg-white/10"
                            }`}
                        >
                          <LayoutDashboard size={14} />
                          {name}
                        </button>
                      )
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}

          <div>
            <p className="mb-3 px-3 text-[10px] font-semibold
              tracking-wider text-blue-200/70">
              PAGES
            </p>
            <button className="flex w-full items-center gap-3
              rounded-lg px-3 py-3 text-sm text-blue-100 hover:bg-white/10">
              <Settings size={17} />
              Settings
            </button>
          </div>
        </nav>

        {/* Administrator */}
        <div className="m-3 flex items-center gap-3 rounded-full
          border border-white/20 bg-white/10 p-2">
          <img
            src="https://i.pravatar.cc/100?img=11"
            alt="Administrator"
            className="h-9 w-9 rounded-full"
          />

          <div className="min-w-0">
            <p className="truncate text-xs font-semibold">
              Leonardo DiCaprio
            </p>
            <p className="text-[10px] text-blue-200">
              Administrator
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}