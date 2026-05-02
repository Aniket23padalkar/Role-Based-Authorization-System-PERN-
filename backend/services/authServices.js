import { insertUserInDB, userExistsInDB } from "../repository/authRepo.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const generateToken = ({ user_id, username, email_id, role }) => {
  return jwt.sign(
    { user_id, username, email_id, role },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    },
  );
};

export const loginService = async (body) => {
  const { email_id, password } = body;

  if (!email_id || !password) {
    const err = new Error("Please provide all the required fields");
    err.statusCode = 400;
    throw err;
  }

  const user = await userExistsInDB(email_id);

  if (user.rows.length === 0) {
    const err = new Error("User not exists! Please register");
    err.statusCode = 400;
    throw err;
  }

  const userData = user.rows[0];

  const isMatch = await bcrypt.compare(password, userData.password_hash);

  if (!isMatch) {
    const err = new Error("Password does not match!");
    err.statusCode = 400;
    throw err;
  }

  const token = generateToken({
    user_id: userData.user_id,
    username: userData.username,
    email_id: userData.email_id,
    role: userData.role,
  });

  return {
    token,
    user: {
      user_id: userData.user_id,
      username: userData.username,
      email_id: userData.email_id,
      role: userData.role,
    },
  };
};

export const registerService = async (body) => {
  const { username, email_id, password } = body;

  if (!username || !email_id || !password) {
    const err = new Error("Please provide all the required fields");
    err.statusCode = 400;
    throw err;
  }

  const userExists = await userExistsInDB(email_id);

  if (userExists.rows.length > 0) {
    const err = new Error("User already exists!");
    err.statusCode = 400;
    throw err;
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const result = await insertUserInDB({ username, email_id, hashedPassword });

  return { message: "User registered successfully!" };
};
