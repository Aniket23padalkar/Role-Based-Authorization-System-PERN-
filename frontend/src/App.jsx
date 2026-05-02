import Navbar from "./components/Navbar";
import { Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { useContext } from "react";
import { AuthContext } from "./context/authContext";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Protect from "./layout/Protect";

export default function App() {
  const { auth } = useContext(AuthContext);
  return (
    <>
      {auth && <Navbar />}
      <main className="flex justify-center items-center h-full w-full">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/"
            element={
              <Protect>
                {auth?.role === "admin" ? (
                  <AdminDashboard />
                ) : (
                  <UserDashboard />
                )}
              </Protect>
            }
          />
        </Routes>
      </main>
    </>
  );
}
