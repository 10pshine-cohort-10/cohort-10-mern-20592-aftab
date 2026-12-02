// import bcrypt from "bcryptjs";
// import User from "../models/User.js";

// const registerUser = async ({ name, email, password }) => {
//   const normalizedEmail = email.toLowerCase().trim();

//   // Check whether the email already exists
//   const existingUser = await User.findOne({
//     email: normalizedEmail,
//   });

//   if (existingUser) {
//     const error = new Error("Email is already registered");
//     error.statusCode = 409;
//     throw error;
//   }

//   // Hash the password before saving
//   const hashedPassword = await bcrypt.hash(password, 12);

//   // Create a new user
//   const user = await User.create({
//     name,
//     email: normalizedEmail,
//     password: hashedPassword,
//   });

//   // Never return the password
//   return {
//     id: user._id,
//     name: user.name,
//     email: user.email,
//     createdAt: user.createdAt,
//   };
// };

// export default {registerUser,};

import bcrypt from "bcryptjs";
import User from "../models/User.js";
import logger from "../utils/logger.js";

const registerUser = async ({ name, email, password }) => {
  const normalizedEmail = email.trim().toLowerCase();

  // Check whether the email already exists
  const existingUser = await User.findOne({
    email: normalizedEmail,
  });

  if (existingUser) {
    const error = new Error("Email is already registered");
    error.statusCode = 409;
    throw error;
  }

  // Hash password before saving
  const hashedPassword = await bcrypt.hash(password, 12);

  // Create and save user in MongoDB
  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password: hashedPassword,
  });

  // Log successful database insertion without sensitive information
  // logger.info(
  //   { userId: user._id.toString() },
  //   "User saved successfully in MongoDB"
  // );

  // Never return password
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
  };
};

export default {
  registerUser,
};
