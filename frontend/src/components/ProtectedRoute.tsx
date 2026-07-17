import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  role: "admin" | "agent";
};
export default function ProtectedRoute({
  children,
  role,
}: Props) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="h-screen flex justify-center items-center">
        Loading...
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate
        to={
          role === "admin"
            ? "/admin/login"
            : "/agent/login"
        }
      />
    );
  }

  if (user.role !== role) {
    return <Navigate to="/" />;
  }

  return children;
}