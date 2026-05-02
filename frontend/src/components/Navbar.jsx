import { useContext, useState } from "react";
import { logoutUser } from "../api/AuthApi";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/authContext";

export default function Navbar() {
  const [message, setMessage] = useState(null);
  const { setAuth } = useContext(AuthContext);
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      const result = await logoutUser();
      setMessage(result.message);
      console.log(result);
      navigate("/login");
      setAuth(null);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <nav className="flex justify-between w-full p-4 text-white text-2xl bg-blue-950">
      <h1 className="font-bold">PERN-Authorization</h1>
      <div>
        <button
          onClick={handleLogout}
          className="text-xl bg-red-500 rounded h-8 px-2"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
