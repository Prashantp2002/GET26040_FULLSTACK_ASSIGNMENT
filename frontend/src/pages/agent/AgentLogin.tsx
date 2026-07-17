import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

type LoginForm = {
  email: string;
  password: string;
};

export default function AgentLogin() {
  const { register, handleSubmit } = useForm<LoginForm>();

  const { login } = useAuth();

  const navigate = useNavigate();

  const onSubmit = async (data: LoginForm) => {
    try {
      await login({
        ...data,
        role: "agent",
      });

      navigate("/agent/dashboard");
    } catch (err: any) {
      alert(
        err.response?.data?.message || "Login Failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-lg shadow-md w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          Agent Login
        </h2>

        <input
          {...register("email")}
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded mb-4"
        />

        <input
          {...register("password")}
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded mb-6"
        />

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700 transition"
        >
          Login
        </button>

        {/* Divider */}
        <div className="my-6 flex items-center">
          <div className="flex-1 border-t"></div>
          <span className="px-3 text-gray-500 text-sm">OR</span>
          <div className="flex-1 border-t"></div>
        </div>

        {/* Back to Admin Login */}
        <Link
          to="/admin/login"
          className="block w-full text-center bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition"
        >
          Go to Admin Login
        </Link>
      </form>
    </div>
  );
}