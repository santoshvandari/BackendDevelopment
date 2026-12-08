import jwt from "jsonwebtoken";
import {
  ACCESS_TOKEN_SECRET_KEY,
  ACCESS_TOKNE_EXPIRES_SECONDS,
} from "../constants/index.js";

const generateAccessToken = (id, email) => {
  return jwt.sign(
    {
      id: id,
      email: email,
    },
    ACCESS_TOKEN_SECRET_KEY,
    {
      expiresIn: ACCESS_TOKNE_EXPIRES_SECONDS,
    },
  );
};

const validateAccessToken = (token) => {
  try {
    const decoded = jwt.verify(token, ACCESS_TOKEN_SECRET_KEY);
    return decoded;
  } catch (error) {
    console.error("ERROR : ",error)
    return null;
  }
};

export {generateAccessToken, validateAccessToken};
