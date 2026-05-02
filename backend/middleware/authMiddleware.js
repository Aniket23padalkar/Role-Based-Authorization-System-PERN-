import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      const err = new Error("Not authorized, no token!");
      err.statusCode = 401;
      throw err;
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();
  } catch (err) {
    console.error(err);
    err.statusCode = 401;
    next(err);
  }
};

export const verifyRole = (role) => {
  return (req, res, next) => {
    if (req.user?.role !== role) {
      const err = new Error("Access denied");
      err.statusCode = 403;
      return next(err);
    }
    next();
  };
};
