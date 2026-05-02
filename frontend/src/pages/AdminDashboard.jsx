import { useEffect, useState } from "react";
import { deleteUser, getAllUsers } from "../api/UsersApi";
import { DNA } from "react-loader-spinner";

export default function AdminDashboard() {
  const [users, setUsers] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState(null);

  useEffect(() => {
    async function fetchAllUsers() {
      setError(null);
      try {
        const result = await getAllUsers({ limit: 2, currentPage });

        setUsers(result.users);
        setPagination({
          limit: result.limit,
          total: result.total,
          totalPages: result.totalPages,
          offset: result.offset,
        });
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchAllUsers();
  }, [currentPage]);

  function handlePrev() {
    setCurrentPage(Math.max(currentPage - 1, 1));
  }

  function handleNext() {
    setCurrentPage(Math.min(currentPage + 1, pagination?.totalPages));
  }

  async function handleDelete(id) {
    console.log(id);

    try {
      const result = await deleteUser(id);

      console.log(result);
      const res = await getAllUsers({ limit: 2, currentPage });

      if (res.users.length === 0 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      } else {
        setUsers(res.users);
        setPagination({
          limit: res.limit,
          total: res.total,
          totalPages: res.totalPages,
          offset: res.offset,
        });
      }
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <section className="flex flex-col items-center justify-center shadow p-4 rounded-lg w-110">
      <h1 className="font-bold mb-4 text-2xl">Admin DashBoard</h1>
      <div className="flex flex-col items-center w-full">
        <h2 className="self-baseline">User Management</h2>
        {loading ? (
          <div className="flex items-center justify-center w-full">
            <DNA />
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>No.</th>
                <th>Name</th>
                <th>Email_Id</th>
                <th>Role</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {users?.map((user, index) => (
                <tr key={user.user_id}>
                  <td>{pagination?.offset + index + 1}</td>
                  <td>{user.username}</td>
                  <td>{user.email_id}</td>
                  <td className="capitalize text-sm">{user.role}</td>
                  <td>
                    <button
                      disabled={user.role === "admin"}
                      onClick={() => handleDelete(user.user_id)}
                      className={` text-white text-xs rounded px-1 ${user.role === "admin" ? "bg-gray-400" : "bg-red-500 hover:bg-red-400 cursor-pointer"}`}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <div className="flex items-center justify-center mt-4 py-2 w-full gap-1">
          <button
            disabled={currentPage === 1}
            onClick={handlePrev}
            className={`text-sm rounded px-1 ${currentPage === 1 ? "bg-gray-300 text-gray-400" : "bg-gray-400"}`}
          >
            {"< Prev"}
          </button>
          {Array.from({ length: pagination?.totalPages }).map((page, i) => (
            <button
              key={i}
              onClick={(e) => setCurrentPage(i + 1)}
              className={`px-2 rounded ${currentPage === i + 1 ? "bg-blue-300" : "bg-blue-500"}`}
            >
              {i + 1}
            </button>
          ))}
          <button
            disabled={currentPage === pagination?.totalPages}
            onClick={handleNext}
            className={`text-sm rounded px-1 ${currentPage === pagination?.totalPages ? "bg-gray-300 text-gray-400" : "bg-gray-400"}`}
          >
            {"Next >"}
          </button>
        </div>
      </div>
    </section>
  );
}
