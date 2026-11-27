
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Building2,
  Users,
  Wallet,
  ClipboardList,
  Settings,
  UserCircle,
  LogOut
} from "lucide-react";

function SideBar() {
  const menuItems = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Startups", path: "/startups", icon: Building2 },
    { name: "Investors", path: "/investors", icon: Users },
    { name: "Funding Requests", path: "/funding-requests", icon: Wallet },
    { name: "Tasks & Activities", path: "/tasks", icon: ClipboardList },
    { name: "Settings", path: "/settings", icon: Settings }
  ];

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-5">

      <h2 className="text-xl font-bold mb-8">
        FUND BRIDGE
      </h2>

      <p className="text-xs text-gray-400 mb-4">
        MAIN MENU
      </p>

      <div className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-lg transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-300 hover:bg-slate-700"
                }`
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </div>

      <div className="mt-10 border-t border-gray-700 pt-5 space-y-3">
        <NavLink
          to="/profile"
          className="flex items-center gap-3 p-3 hover:bg-slate-700 rounded-lg"
        >
          <UserCircle size={20} />
          My Profile
        </NavLink>

        <button className="flex items-center gap-3 p-3 text-gray-300">
          <LogOut size={20} />
          Logout
        </button>
      </div>

    </aside>
  );
}

export default SideBar;
