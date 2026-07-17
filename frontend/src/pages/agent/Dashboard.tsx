import { useEffect, useState } from "react";
import {
  Users,
  FileText,
  CheckCircle,
  XCircle,
  IndianRupee,
} from "lucide-react";
import { getDashboardStats } from "../../api/dashboardApi";

interface DashboardStats {
  totalCustomers: number;
  totalPolicies: number;
  activePolicies: number;
  inactivePolicies: number;
  totalPremium: number;
}

export default function AgentDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalCustomers: 0,
    totalPolicies: 0,
    activePolicies: 0,
    inactivePolicies: 0,
    totalPremium: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboard();
  }, []);

  async function fetchDashboard() {
    try {
      setLoading(true);

      const res = await getDashboardStats();

      console.log("Dashboard API Response:", res.data);

      if (res.data.success) {
        setStats(res.data.data);
      } else {
        setError("Unable to load dashboard data.");
      }
    } catch (err: any) {
      console.error(err);

      if (err.response) {
        console.log(err.response.data);
      }

      setError("Failed to load dashboard.");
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

  if (error) {
    return (
      <div className="p-8 text-red-600 font-semibold">
        {error}
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">
        Agent Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

        <div className="bg-white rounded-xl shadow-lg p-6 border">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-500">Total Customers</p>
              <h2 className="text-4xl font-bold mt-2">
                {stats.totalCustomers}
              </h2>
            </div>

            <div className="bg-blue-500 text-white rounded-full p-4">
              <Users size={32} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-500">Policies Issued</p>
              <h2 className="text-4xl font-bold mt-2">
                {stats.totalPolicies}
              </h2>
            </div>

            <div className="bg-purple-500 text-white rounded-full p-4">
              <FileText size={32} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-500">Active Policies</p>
              <h2 className="text-4xl font-bold mt-2">
                {stats.activePolicies}
              </h2>
            </div>

            <div className="bg-green-500 text-white rounded-full p-4">
              <CheckCircle size={32} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-500">Inactive Policies</p>
              <h2 className="text-4xl font-bold mt-2">
                {stats.inactivePolicies}
              </h2>
            </div>

            <div className="bg-red-500 text-white rounded-full p-4">
              <XCircle size={32} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border md:col-span-2 xl:col-span-1">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-500">Total Premium</p>
              <h2 className="text-3xl font-bold mt-2">
                ₹{stats.totalPremium.toLocaleString("en-IN")}
              </h2>
            </div>

            <div className="bg-yellow-500 text-white rounded-full p-4">
              <IndianRupee size={32} />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}