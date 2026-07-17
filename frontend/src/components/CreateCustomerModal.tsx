import { useForm } from "react-hook-form";
import { createCustomer } from "../api/customerApi";

type Props = {
  onClose: () => void;
  onSuccess: () => void;
};

type CustomerForm = {
  fullName: string;
  dateOfBirth: string;
  mobile: string;
  email?: string;
  aadhaar: string;
  pan?: string;
  address: string;
};

export default function CreateCustomerModal({
  onClose,
  onSuccess,
}: Props) {
  const {
    register,
    handleSubmit,
    reset,
  } = useForm<CustomerForm>();

  async function onSubmit(data: CustomerForm) {
    try {
      await createCustomer(data);

      alert("Customer created successfully");

      reset();
      onSuccess();
      onClose();
    } catch (error: any) {
      alert(
        error.response?.data?.message ||
        "Failed to create customer"
      );
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
      <div className="bg-white rounded-lg p-6 w-[600px]">
        <h2 className="text-2xl font-bold mb-6">
          Create Customer
        </h2>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
        >
          <input
            {...register("fullName", { required: true })}
            placeholder="Full Name"
            className="w-full border p-3 rounded"
          />

          <input
            {...register("dateOfBirth", { required: true })}
            type="date"
            className="w-full border p-3 rounded"
          />

          <input
            {...register("mobile", { required: true })}
            placeholder="Mobile Number"
            className="w-full border p-3 rounded"
          />

          <input
            {...register("email")}
            placeholder="Email"
            className="w-full border p-3 rounded"
          />

          <input
            {...register("aadhaar", { required: true })}
            placeholder="Aadhaar Number"
            className="w-full border p-3 rounded"
          />

          <input
            {...register("pan")}
            placeholder="PAN Number"
            className="w-full border p-3 rounded"
          />

          <textarea
            {...register("address", { required: true })}
            placeholder="Address"
            className="w-full border p-3 rounded"
          />

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="border px-5 py-2 rounded"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-green-600 text-white px-5 py-2 rounded"
            >
              Create Customer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}