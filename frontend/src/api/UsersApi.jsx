const API = "http://localhost:5000/api/users";

export const getUser = async () => {
  const res = await fetch(`${API}/me`, {
    method: "GET",
    credentials: "include",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message);
  }
  return data;
};

export const getAllUsers = async ({ limit, currentPage }) => {
  const res = await fetch(`${API}?currentPage=${currentPage}?limit=${limit}`, {
    method: "GET",
    credentials: "include",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message);
  }

  return data;
};

export const deleteUser = async (id) => {
  const res = await fetch(`${API}/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  const data = await res.json();

  return data;
};
