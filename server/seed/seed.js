import bcrypt from "bcryptjs";
import User from "../models/user.js";
import { ROLES } from "../enums/roles.js";

const seedAdmin = async () => {
  const existingAdmin = await User.findOne({ role: ROLES.ADMIN });
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash("admin123", 10);
    await User.create({
      name: "Admin",
      email: "admin@example.com",
      password: hashedPassword,
      role: ROLES.ADMIN,
    });
    console.log("Admin seeded");
  }
};

export default seedAdmin;
