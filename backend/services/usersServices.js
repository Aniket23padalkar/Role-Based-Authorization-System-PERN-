import {
  deleteUserFromDB,
  getProfileFromDB,
  getUsersCount,
  getUsersFromDB,
} from "../repository/usersRepo.js";

export const getUsersService = async (query) => {
  const page = parseInt(query.currentPage) || 1;
  const limit = parseInt(query.limit) || 2;
  const offset = (page - 1) * limit;

  const total = await getUsersCount();

  const totalCount = Number(total.rows[0].count);

  const users = await getUsersFromDB(limit, offset);

  return {
    currentPage: page,
    limit,
    totalPages: Math.ceil(totalCount / limit),
    total: totalCount,
    users: users.rows,
    offset: offset,
  };
};

export const deleteUserService = async (id) => {
  const deleted = await deleteUserFromDB(id);

  return { message: "User deleted successfully!" };
};

export const getProfileService = async (user_id) => {
  const user = await getProfileFromDB(user_id);

  return { user: user.rows[0] };
};
