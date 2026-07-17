import { Outlet } from "react-router-dom";
import Sidebar from "../components/AgentSidebar";
import Navbar from "../components/AgentNavbar";

export default function AgentLayout() {
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}