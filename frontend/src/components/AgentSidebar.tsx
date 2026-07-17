import { NavLink } from "react-router-dom";

export default function AgentSidebar() {
  return (
    <aside className="w-64 bg-green-700 text-white">
      <div className="p-6 text-2xl font-bold border-b border-green-600">
        Agent Portal
      </div>

      <nav className="p-4 space-y-2">
        <NavLink
          to="/agent/dashboard"
          className="block p-3 rounded hover:bg-green-600"
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/agent/customers"
          className="block p-3 rounded hover:bg-green-600"
        >
          Customers
        </NavLink>
      </nav>
    </aside>
  );
}