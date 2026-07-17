import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserRound,
  FileText,
} from "lucide-react";

export default function Sidebar() {
  const menuItems = [
   {
  name: "Dashboard",
  path: "/admin/dashboard",
  icon: LayoutDashboard,
},
{
  name: "Agents",
  path: "/admin/agents",
  icon: Users,
},
{
  name: "Customers",
  path: "/admin/customers",
  icon: UserRound,
},
{
  name: "Policies",
  path: "/admin/policies",
  icon: FileText,
},
  ];

  return (
    <aside className="w-64 bg-blue-800 text-white flex flex-col shadow-lg">
      <div className="text-2xl font-bold p-6 border-b border-blue-700">
        Insurance PMS
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-lg transition ${
                  isActive
                    ? "bg-white text-blue-800 font-semibold"
                    : "hover:bg-blue-700"
                }`
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}