import pool from "../config/db.js";

export const userExistsInDB = async (email_id) => {
  const query = `
        SELECT *
        FROM users
        WHERE email_id = $1
    `;
  return pool.query(query, [email_id]);
};

export const insertUserInDB = async ({
  username,
  email_id,
  hashedPassword,
}) => {
  const query = `
        INSERT INTO users(
            username,
            email_id,
            password_hash
        )
        VALUES($1,$2,$3)
    `;

  return pool.query(query, [username, email_id, hashedPassword]);
};
