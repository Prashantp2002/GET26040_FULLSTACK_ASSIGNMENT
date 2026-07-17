import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getAgentDetails } from "../../api/adminApi";

export default function AgentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [agent, setAgent] = useState<any>(null);

  useEffect(() => {
    async function loadAgent() {
      try {
        const res = await getAgentDetails(id!);
        setAgent(res.data);
      } catch (err) {
        console.error("Failed to load agent:", err);
      } finally {
        setLoading(false);
      }
    }

    loadAgent();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <h2 className="text-xl font-semibold">
          Loading Agent Details...
        </h2>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-8">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-blue-600 hover:text-blue-800"
      >
        ← Back
      </button>

      {/* Heading */}
      <h1 className="text-3xl font-bold mb-8">
        Agent Details
      </h1>

      {/* Agent Information */}
      <div className="grid grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold">Name</h3>
          <p>{agent?.agent?.name}</p>
        </div>

        <div>
          <h3 className="font-semibold">Email</h3>
          <p>{agent?.agent?.email}</p>
        </div>

        <div>
          <h3 className="font-semibold">Role</h3>
          <p className="capitalize">
            {agent?.agent?.role}
          </p>
        </div>

        <div>
          <h3 className="font-semibold">Status</h3>
          <p>
            {agent?.agent?.isActive
              ? "Active"
              : "Inactive"}
          </p>
        </div>
      </div>

      <hr className="my-8" />

      {/* Performance */}
      <h2 className="text-2xl font-bold mb-4">
        Performance
      </h2>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-gray-100 p-5 rounded-lg">
          <h3>Total Customers</h3>

          <p className="text-3xl font-bold">
            {agent?.summary?.customers ?? 0}
          </p>
        </div>

        <div className="bg-gray-100 p-5 rounded-lg">
          <h3>Total Policies</h3>

          <p className="text-3xl font-bold">
            {agent?.summary?.policies ?? 0}
          </p>
        </div>

        <div className="bg-gray-100 p-5 rounded-lg">
          <h3>Active Policies</h3>

          <p className="text-3xl font-bold">
            {agent?.summary?.activePolicies ?? 0}
          </p>
        </div>

        <div className="bg-gray-100 p-5 rounded-lg">
          <h3>Total Premium</h3>

          <p className="text-3xl font-bold">
            ₹
            {(agent?.summary?.totalPremium ?? 0).toLocaleString(
              "en-IN"
            )}
          </p>
        </div>
      </div>
    </div>
  );
}