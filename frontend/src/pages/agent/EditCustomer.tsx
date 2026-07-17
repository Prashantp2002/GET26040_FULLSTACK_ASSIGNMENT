import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";

import {
  getCustomerForEdit,
  updateCustomer,
} from "../../api/customerApi";

type CustomerForm = {
  fullName: string;
  dateOfBirth: string;
  mobile: string;
  email?: string;
  aadhaar: string;
  pan?: string;
  address: string;
};

export default function EditCustomer() {
  const { id } = useParams();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<CustomerForm>();

  useEffect(() => {
    loadCustomer();
  }, []);

  async function loadCustomer() {
    try {
      const res = await getCustomerForEdit(id!);

      const customer = res.data.customer;

      reset({
        fullName: customer.fullName,
        dateOfBirth: customer.dateOfBirth
          ? customer.dateOfBirth.substring(0, 10)
          : "",
        mobile: customer.mobile,
        email: customer.email,
        aadhaar: customer.aadhaar,
        pan: customer.pan,
        address: customer.address,
      });
    } catch (error) {
      console.error(error);
      alert("Failed to load customer");
    }
  }

  async function onSubmit(data: CustomerForm) {
    try {
      await updateCustomer(id!, data);

      alert("Customer updated successfully");

      navigate("/agent/customers");
    } catch (error: any) {
      alert(
        error.response?.data?.message ||
          "Failed to update customer"
      );
    }
  }

  return (
    <div className="p-6 flex justify-center">
      <div className="bg-white shadow rounded-lg p-6 w-full max-w-3xl">

        <h1 className="text-3xl font-bold mb-6">
          Edit Customer
        </h1>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
        >
          <input
            {...register("fullName", {
              required: true,
            })}
            placeholder="Full Name"
            className="w-full border rounded p-3"
          />

          <input
            {...register("dateOfBirth", {
              required: true,
            })}
            type="date"
            className="w-full border rounded p-3"
          />

          <input
            {...register("mobile", {
              required: true,
            })}
            placeholder="Mobile"
            className="w-full border rounded p-3"
          />

          <input
            {...register("email")}
            placeholder="Email"
            className="w-full border rounded p-3"
          />

          <input
            {...register("aadhaar", {
              required: true,
            })}
            placeholder="Aadhaar"
            className="w-full border rounded p-3"
          />

          <input
            {...register("pan")}
            placeholder="PAN"
            className="w-full border rounded p-3"
          />

          <textarea
            {...register("address", {
              required: true,
            })}
            placeholder="Address"
            className="w-full border rounded p-3"
          />

          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={() =>
                navigate("/agent/customers")
              }
              className="border px-5 py-2 rounded"
            >
              Cancel
            </button>

            <button
              disabled={isSubmitting}
              className="bg-green-600 text-white px-5 py-2 rounded disabled:opacity-50"
            >
              {isSubmitting
                ? "Updating..."
                : "Update Customer"}
            </button>

          </div>
        </form>

      </div>
    </div>
  );
}