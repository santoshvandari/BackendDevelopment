import bcrypt from "bcrypt";

// Password Hashing Function
export const hashPassword = async (password) => {
  return bcrypt.hash(password, 12);
};

// Function to compare the password (Normally used in login)
export const comparePassword = (candidatePassword, hashPassword) => {
  return bcrypt.compare(candidatePassword, hashPassword);
};
