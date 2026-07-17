import api from "./axios";

export const getPolicies = () => {
  return api.get("/admin/policies");
};

export const updatePolicyStatus = (
  id: string,
  status: string
) => {
  return api.patch(`/admin/policies/${id}/status`, {
    status,
  });
};