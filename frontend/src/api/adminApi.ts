import api from "./axios";

export const getAgents = (
  page = 1,
  limit = 10,
  status = ""
) => {
  let url = `/admin/agents?page=${page}&limit=${limit}`;

  if (status) {
    url += `&status=${status}`;
  }

  return api.get(url);
};

export const createAgent = (data: {
  name: string;
  email: string;
  password: string;
}) => api.post("/admin/agents", data);

export const getAgentDetails = (id: string) =>
  api.get(`/admin/agents/${id}`);

// Update Agent Status (Active / Inactive)
export const updateAgentStatus = (
  id: string,
  isActive: boolean
) =>
  api.patch(`/admin/agents/${id}/status`, {
    isActive,
  });

// (Optional)
// Keep this only if your backend still uses DELETE to deactivate agents.
// If you've switched completely to PATCH /status, you can remove this.
export const deactivateAgent = (id: string) =>
  api.delete(`/admin/agents/${id}`);