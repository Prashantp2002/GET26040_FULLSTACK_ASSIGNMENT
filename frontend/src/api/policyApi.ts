import api from "./axios";
import type { IssuePolicyForm } from "../types/policy";

export const issuePolicy = (
  data: IssuePolicyForm
) => {
  return api.post("/policies/issue", data);
};

export const getCustomerPolicies = (
  customerId: string
) => {
  return api.get(
    `/policies/customer/${customerId}`
  );
};