import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import CreateAgentModal from "../../components/CreateAgentModal";


import {
  getAgents,
  updateAgentStatus,
} from "../../api/adminApi";

import type { Agent } from "../../types/agent";

export default function AgentList() {
  const navigate = useNavigate();

  const PAGE_SIZE = 10;

  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalAgents: 0,
    limit: PAGE_SIZE,
  });

  useEffect(() => {
    loadAgents();
  }, [statusFilter, page]);

  async function loadAgents() {
    try {
      setLoading(true);

      const res = await getAgents(
        page,
        pagination.limit,
        statusFilter
      );

      setAgents(res.data.agents);
      setPagination(res.data.pagination);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(
  agent: Agent,
  isActive: boolean
) {
  try {
    await updateAgentStatus(
      agent._id,
      isActive
    );

    loadAgents();
  } catch (error) {
    console.error(error);
    alert("Failed to update agent status");
  }
}

  if (loading) {
    return (
      <div className="flex justify-center items-center h-60">
        <h2 className="text-xl font-semibold">
          Loading...
        </h2>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          Agents
        </h1>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
        >
          + Create Agent
        </button>
      </div>

      {/* Filter */}
      <div className="mb-6 flex items-center gap-3">
        <label className="font-medium">
          Status:
        </label>

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="border rounded px-3 py-2"
        >
          <option value="">
            All
          </option>

          <option value="active">
            Active
          </option>

          <option value="inactive">
            Inactive
          </option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">
                Name
              </th>

              <th className="p-3 text-left">
                Email
              </th>

              <th className="p-3 text-left">
                Status
              </th>

              <th className="p-3 text-left">
                Role
              </th>

              <th className="p-3 text-center">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {agents.length > 0 ? (
              agents.map((agent) => (
                <tr
                  key={agent._id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="p-3">
                    {agent.name}
                  </td>

                  <td className="p-3">
                    {agent.email}
                  </td>

                  <td className="p-3">
                    {agent.isActive ? (
                      <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">
                        Active
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full bg-red-100 text-red-700 text-sm">
                        Inactive
                      </span>
                    )}
                  </td>

                  <td className="p-3 capitalize">
                    {agent.role}
                  </td>

                  <td className="p-3">
                    <div className="flex justify-center gap-3 items-center">
  <button
    onClick={() =>
      navigate(`/admin/agents/${agent._id}`)
    }
    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
  >
    View
  </button>

  <select
    value={
      agent.isActive ? "Active" : "Inactive"
    }
    onChange={(e) =>
      handleStatusChange(
        agent,
        e.target.value === "Active"
      )
    }
    className="border rounded px-3 py-1"
  >
    <option value="Active">Active</option>
    <option value="Inactive">
      Inactive
    </option>
  </select>
</div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="text-center py-8 text-gray-500"
                >
                  No agents found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-6">
        <div className="text-sm text-gray-600">
          Showing page{" "}
          <strong>
            {pagination.currentPage}
          </strong>{" "}
          of{" "}
          <strong>
            {pagination.totalPages}
          </strong>

          {" • "}

          Total Agents:{" "}
          <strong>
            {pagination.totalAgents}
          </strong>
        </div>

        <div className="flex gap-2">
          <button
            disabled={page === 1}
            onClick={() =>
              setPage((prev) => prev - 1)
            }
            className="px-4 py-2 border rounded disabled:opacity-50"
          >
            Previous
          </button>

          <button
            disabled={
              page === pagination.totalPages
            }
            onClick={() =>
              setPage((prev) => prev + 1)
            }
            className="px-4 py-2 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <CreateAgentModal
          onClose={() =>
            setShowModal(false)
          }
          onSuccess={loadAgents}
        />
      )}
    </div>
  );
}