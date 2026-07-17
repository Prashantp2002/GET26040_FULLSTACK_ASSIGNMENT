import { useForm } from "react-hook-form";
import { createAgent } from "../api/adminApi";
import { toast } from "react-toastify";

type Props = {
  onClose: () => void;
  onSuccess: () => void;
};

type FormData = {
  name: string;
  email: string;
  password: string;
};

export default function CreateAgentModal({
  onClose,
  onSuccess,
}: Props) {
  const {
    register,
    handleSubmit,
    reset,
  } = useForm<FormData>();

  async function onSubmit(data: FormData) {
    try {
      await createAgent(data);

      toast.success("Agent created successfully");

      reset();

      onSuccess();

      onClose();
    } catch (error: any) {
      toast.error(
  error.response?.data?.message ||
  "Failed to create agent"
);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white rounded-lg w-[450px] p-6">
        <h2 className="text-2xl font-bold mb-5">
          Create Agent
        </h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <input
            {...register("name", { required: true })}
            placeholder="Full Name"
            className="w-full border rounded p-3 mb-4"
          />

          <input
            {...register("email", { required: true })}
            type="email"
            placeholder="Email"
            className="w-full border rounded p-3 mb-4"
          />

          <input
            {...register("password", { required: true })}
            type="password"
            placeholder="Password"
            className="w-full border rounded p-3 mb-6"
          />

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded border"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-blue-600 text-white px-5 py-2 rounded"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}