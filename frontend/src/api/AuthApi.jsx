const API = "http://localhost:5000/api/auth";

export const registerUser = async (data) => {
  const res = await fetch(`${API}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = res.json();

  return result;
};

export const loginUser = async (data) => {
  const res = await fetch(`${API}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
    credentials: "include",
  });

  const result = res.json();

  return result;
};

export const logoutUser = async () => {
  const res = await fetch(`${API}/logout`, {
    method: "POST",
    credentials: "include",
  });

  const result = res.json();

  return result;
};
