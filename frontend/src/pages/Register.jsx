import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { registerUser } from "../api/AuthApi";
import { DNA } from "react-loader-spinner";

export default function Register() {
  const [register, setRegister] = useState({
    username: "",
    email_id: "",
    password: "",
  });
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { value, name } = e.target;

    setRegister((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage(null);
    setLoading(true);
    try {
      const result = await registerUser(register);

      setMessage(result.message);
    } catch (err) {
      console.log(err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="flex flex-col items-center shadow rounded-xl shadow-gray-300 w-80 p-4">
      <h1 className="font-bold text-2xl mb-4">Register</h1>
      {message && <p className="text-xs mb-2">{message}</p>}
      <form className="flex flex-col w-full" onSubmit={handleSubmit}>
        <input
          className="input"
          value={register.username}
          type="text"
          placeholder="Username"
          onChange={handleChange}
          name="username"
        />
        <input
          className="input"
          value={register.email_id}
          type="email"
          placeholder="Email-ID"
          onChange={handleChange}
          name="email_id"
        />
        <input
          className="input"
          value={register.password}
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
            "Submit"
          )}
        </button>
      </form>
      <Link to="/login">
        <p className="text-xs text-blue-700 mt-2 underline">
          Already registered? Login here!
        </p>
      </Link>
    </section>
  );
}
