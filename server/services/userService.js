import User from "../models/user.js";
import bcrypt from "bcryptjs";
import { ROLES } from "../enums/roles.js";

export const createManagerService = async ({ name, email, password }) => {
  const existing = await User.findOne({ email });
  if (existing) throw new Error("Email already exists");

  const hashed = await bcrypt.hash(password, 10);
  const manager = await User.create({
    name,
    email,
    password: hashed,
    role: ROLES.MANAGER,
  });

  return {
    _id: manager._id,
    name: manager.name,
    email: manager.email,
    role: manager.role,
  };
};

export const deleteManagerService = async (id) => {
  const manager = await User.findById(id);
  if (!manager) throw new Error("Manager not found");
  if (manager.role !== ROLES.MANAGER) throw new Error("User is not a manager");

  await User.findByIdAndDelete(id);
};

export async function getAllManagers() {
  try {
    const managers = await User.find({ role: ROLES.MANAGER }).select(
      "-password"
    );
    return managers;
  } catch (err) {
    console.error("Error fetching managers:", err);
    throw err;
  }
}
