import { Outlet } from "react-router-dom";
import { useAuth } from "../../store/useAuth";
import UserLayout from "./UserLayout";

export default function AboutLayout() {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? <UserLayout /> : <Outlet />;
}
