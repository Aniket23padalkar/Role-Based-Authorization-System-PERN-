import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../api/AuthApi";
import { DNA } from "react-loader-spinner";
import { AuthContext } from "../context/authContext";

export default function Login() {
  const [login, setLogin] = useState({
    email_id: "",
    password: "",
  });
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const { setAuth } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleChange(e) {
    const { value, name } = e.target;

    setLogin((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage(null);
    setLoading(true);
    try {
      const result = await loginUser(login);

      setAuth(result.user);

      navigate("/");
    } catch (err) {
      console.log(err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="flex flex-col items-center shadow rounded-xl shadow-gray-300 w-80 p-4">
      <h1 className="font-bold text-2xl mb-4">Login</h1>
      {message && <p className="text-xs mb-2">{message}</p>}
      <form className="flex flex-col w-full" onSubmit={handleSubmit}>
        <input
          className="input"
          value={login.email_id}
          type="email"
          placeholder="Email-ID"
          onChange={handleChange}
          name="email_id"
        />
        <input
          className="input"
          value={login.password}
          type="password"
          placeholder="Password"
          onChange={handleChange}
          name="password"
        />
        <button className="flex items-center justify-center bg-orange-400 rounded text-xl h-8 mt-3 text-white hover:bg-orange-300 hover:cursor-pointer">
          {loading ? (
            <DNA
              height="40"
              width="60"
              dnaColorOne="#023e8a"
              dnaColorTwo="#c1121f"
            />
          ) : (
            "Login"
          )}
        </button>
      </form>
      <Link to="/register">
        <p className="text-xs text-blue-700 mt-2 underline">register here!</p>
      </Link>
    </section>
  );
}
