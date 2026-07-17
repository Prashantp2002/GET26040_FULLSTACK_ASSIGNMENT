import { useEffect, useState } from "react";
import {
  getPolicies,
  updatePolicyStatus,
} from "../../api/adminPolicyApi";

interface Policy {
  _id: string;
  policyNumber: string;
  customer: {
    fullName: string;
  };
  agent: {
    name: string;
  };
  premium: number;
  status: string;
}

export default function PolicyManagement() {
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    loadPolicies();
  }, []);

  async function loadPolicies() {
    try {
      const res = await getPolicies();
      setPolicies(res.data.policies);
    } catch (err) {
      console.error(err);
      alert("Failed to load policies");
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(
    id: string,
    status: string
  ) {
    try {
      await updatePolicyStatus(id, status);
      loadPolicies();
    } catch (err) {
      console.error(err);
      alert("Failed to update policy");
    }
  }

  const filteredPolicies = policies.filter((policy) => {
    const matchesSearch =
      policy.policyNumber
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      policy.customer?.fullName
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      policy.agent?.name
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      policy.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="p-8 text-center text-lg">
        Loading policies...
      </div>
    );
  }

  return (
    <div className="p-6">

      {/* Heading */}
      <h1 className="text-3xl font-bold mb-6">
        Policy Management
      </h1>

      {/* Search + Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by policy, customer or agent..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="border rounded-lg px-4 py-2 flex-1"
        />

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value)
          }
          className="border rounded-lg px-4 py-2"
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
<option value="Expired">Expired</option>
<option value="Inactive">Inactive</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-xl shadow">
        <table className="min-w-full">

          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">
                Policy No
              </th>

              <th className="p-4 text-left">
                Customer
              </th>

              <th className="p-4 text-left">
                Agent
              </th>

              <th className="p-4 text-left">
                Premium
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-left">
                Change Status
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredPolicies.length > 0 ? (
              filteredPolicies.map((policy) => (
                <tr
                  key={policy._id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="p-4 font-medium">
                    {policy.policyNumber}
                  </td>

                  <td className="p-4">
                    {policy.customer?.fullName}
                  </td>

                  <td className="p-4">
                    {policy.agent?.name}
                  </td>

                  <td className="p-4">
                    ₹
                    {policy.premium.toLocaleString(
                      "en-IN"
                    )}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold
                      ${
                       policy.status === "Active"
  ? "bg-green-100 text-green-700"
  : policy.status === "Expired"
  ? "bg-yellow-100 text-yellow-700"
  : "bg-red-100 text-red-700"
                      }`}
                    >
                      {policy.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <select
                      value={policy.status}
                      onChange={(e) =>
                        handleStatusChange(
                          policy._id,
                          e.target.value
                        )
                      }
                      className="border rounded-lg px-3 py-2"
                    >
                    <option value="Active">Active</option>
<option value="Expired">Expired</option>
<option value="Inactive">Inactive</option>
                    </select>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="text-center p-8 text-gray-500"
                >
                  No policies found.
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
}