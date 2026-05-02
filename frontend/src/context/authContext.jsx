import { useEffect } from "react";
import { useState } from "react";
import { createContext } from "react";
import { getUser } from "../api/UsersApi";

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  const [auth, setAuth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUser() {
      try {
        const result = await getUser();

        setAuth(result);
      } catch (err) {
        console.error(err);
        setAuth(null);
      } finally {
        setLoading(false);
      }
    }
    fetchUser();
  }, []);
  return (
    <AuthContext.Provider value={{ auth, setAuth, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
