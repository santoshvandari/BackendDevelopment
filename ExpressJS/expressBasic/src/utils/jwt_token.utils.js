import jwt from "jsonwebtoken";
import {
  ACCESS_TOKEN_SECRET_KEY,
  ACCESS_TOKNE_EXPIRES_SECONDS,
  ALGORITHM,
} from "../constants/index.js";

if (!ACCESS_TOKEN_SECRET_KEY) {
  throw new Error("Please set ACCESS_TOKEN_SECRET_KEY in .env");
}

const generateAccessToken = (id, email) => {
  return jwt.sign(
    {
      id: id,
      email: email,
    },
    ACCESS_TOKEN_SECRET_KEY,
    {
      expiresIn: ACCESS_TOKNE_EXPIRES_SECONDS,
      algorithm: ALGORITHM,
    },
  );
};

const validateAccessToken = (token) => {
  try {
    const decoded = jwt.verify(token, ACCESS_TOKEN_SECRET_KEY, {
      algorithms: [ALGORITHM],
    });
    return decoded;
  } catch {
    return null;
  }
};

export {generateAccessToken, validateAccessToken};
