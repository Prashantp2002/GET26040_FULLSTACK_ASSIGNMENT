import api from "./axios";

export const getCustomers = () => {
  return api.get("/admin/customers");
};

export const getCustomerDetails = (id: string) => {
  return api.get(`/admin/customers/${id}`);
};