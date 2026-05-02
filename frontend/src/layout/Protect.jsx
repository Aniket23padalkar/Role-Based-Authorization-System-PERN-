import { useContext } from "react";
import { AuthContext } from "../context/authContext";
import { DNA } from "react-loader-spinner";
import { Navigate } from "react-router-dom";

export default function Protect({ children }) {
  const { auth, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <DNA />
      </div>
    );
  }

  if (!auth) {
    return <Navigate to="/login" />;
  }

  return children;
}
