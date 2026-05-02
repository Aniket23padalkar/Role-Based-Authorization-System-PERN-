import {
  deleteUserService,
  getProfileService,
  getUsersService,
} from "../services/usersServices.js";

export const getUsers = async (req, res) => {
  try {
    const data = await getUsersService(req.query);
    res.status(200).json(data);
  } catch (err) {
    console.error(err);
    if (err.statusCode) {
      res.status(err.statusCode).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const data = await deleteUserService(req.params.id);
    res.status(200).json(data.message);
  } catch (err) {
    console.error(err);

    if (err.statusCode) {
      res.status(err.statusCode).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
  }
};

export const getProfile = async (req, res) => {
  try {
    const data = await getProfileService(req.user.user_id);
    res.status(200).json(data.user);
  } catch (err) {
    console.error(err);

    if (err.statusCode) {
      res.status(err.statusCode).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
  }
};
