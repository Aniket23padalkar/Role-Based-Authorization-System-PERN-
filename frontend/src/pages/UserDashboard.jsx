import { useContext } from "react";
import { AuthContext } from "../context/authContext";

export default function UserDashboard() {
  const { auth } = useContext(AuthContext);
  return (
    <section className="flex flex-col items-center w-80 shadow p-4 rounded-lg">
      <h1 className="font-bold text-2xl mb-4">User Dashboard</h1>
      <div className="flex flex-col w-full items-center">
        <h2 className="underline mb-4">Profile Information</h2>
        <div className="flex flex-col w-full">
          <p className="capitalize">
            <strong>Username:</strong> {auth.username}
          </p>
          <p>
            <strong>Email_id:</strong> {auth.email_id}
          </p>
          <p>
            <strong>Role:</strong> {auth.role}
          </p>
        </div>
      </div>
    </section>
  );
}
