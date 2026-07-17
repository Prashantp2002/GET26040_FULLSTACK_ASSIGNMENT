import api from "./axios";

export const getCustomers = (
  page = 1,
  limit = 10,
  search = ""
) => {
  return api.get(
    `/customers?page=${page}&limit=${limit}&search=${search}`
  );
};

export const getCustomer = (id: string) => {
  return api.get(`/customers/${id}`);
};
export const getCustomerForEdit = (
  id: string
) => {
  return api.get(`/customers/${id}/edit`);
};

export const createCustomer = (data: any) => {
  return api.post("/customers", data);
};

export const updateCustomer = (
  id: string,
  data: any
) => {
  return api.put(`/customers/${id}`, data);
};