import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function GuestRoute({ children }: { children: React.ReactNode }) {
  const { session, loading } = useAuth();

  if (loading) return <p>Cargando...</p>;

  if (session) {
    return <Navigate to="/" replace />;
  }

  return children;
}
