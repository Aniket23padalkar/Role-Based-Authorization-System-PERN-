import pool from "../config/db.js";

export const getUsersCount = async () => {
  const query = `
        SELECT 
            COUNT (*)
        FROM users 
    `;
  return pool.query(query);
};

export const getUsersFromDB = async (limit, offset) => {
  const query = `
        SELECT 
            user_id,
            username,
            email_id,
            role
        FROM users
            ORDER BY created_at ASC
        LIMIT $1 OFFSET $2
    `;

  return pool.query(query, [limit, offset]);
};

export const deleteUserFromDB = async (id) => {
  const query = `
        DELETE
        FROM users
        WHERE user_id = $1
    `;

  return pool.query(query, [id]);
};

export const getProfileFromDB = async (user_id) => {
  const query = `
        SELECT
            user_id,
            username,
            email_id,
            role
        FROM users
        WHERE user_id = $1
    `;

  return pool.query(query, [user_id]);
};
