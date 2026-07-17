import { useEffect, useState } from "react";
import {
  Users,
  UserCheck,
  FileText,
  CheckCircle,
  XCircle,
  IndianRupee,
} from "lucide-react";
import { getAdminDashboard } from "../../api/adminDashboardApi";

interface DashboardData {
  totalAgents: number;
  totalCustomers: number;
  totalPolicies: number;
  activePolicies: number;
  inactivePolicies: number;
  totalPremium: number;
  recentAgents: any[];
  recentPolicies: any[];
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData>({
    totalAgents: 0,
    totalCustomers: 0,
    totalPolicies: 0,
    activePolicies: 0,
    inactivePolicies: 0,
    totalPremium: 0,
    recentAgents: [],
    recentPolicies: [],
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  async function fetchDashboard() {
    try {
      const res = await getAdminDashboard();
      setData(res.data.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="p-8 text-xl font-semibold">
        Loading Dashboard...
      </div>
    );
  }

  const cards = [
    {
      title: "Total Agents",
      value: data.totalAgents,
      icon: <Users size={28} />,
      color: "bg-blue-500",
    },
    {
      title: "Total Customers",
      value: data.totalCustomers,
      icon: <UserCheck size={28} />,
      color: "bg-green-500",
    },
    {
      title: "Policies",
      value: data.totalPolicies,
      icon: <FileText size={28} />,
      color: "bg-purple-500",
    },
    {
      title: "Active Policies",
      value: data.activePolicies,
      icon: <CheckCircle size={28} />,
      color: "bg-emerald-500",
    },
    {
      title: "Inactive Policies",
      value: data.inactivePolicies,
      icon: <XCircle size={28} />,
      color: "bg-red-500",
    },
    {
      title: "Total Premium",
      value: `₹${data.totalPremium.toLocaleString("en-IN")}`,
      icon: <IndianRupee size={28} />,
      color: "bg-yellow-500",
    },
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-8">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {cards.map((card) => (
          <div
            key={card.title}
            className="bg-white rounded-xl shadow-lg p-6 flex justify-between items-center hover:shadow-xl transition"
          >
            <div>
              <p className="text-gray-500 text-sm">
                {card.title}
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {card.value}
              </h2>
            </div>

            <div
              className={`${card.color} text-white rounded-full p-4`}
            >
              {card.icon}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}