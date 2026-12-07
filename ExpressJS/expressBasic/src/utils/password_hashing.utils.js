import bcrypt from "bcrypt";

// Password Hashing Function
export const hashPassword = async (password) => {
  return await bcrypt.hash(password, 12);
};

// Function to compare the password (Normally used in login)
export const comparePassword = async (candidatePassword, hashPassword) => {
  return await bcrypt.compare(candidatePassword, hashPassword);
};
