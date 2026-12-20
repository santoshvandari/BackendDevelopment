import jwt, { type JwtPayload } from "jsonwebtoken";
import type { Types } from "mongoose";
import {
  ACCESS_TOKEN_SECRET_KEY,
  ACCESS_TOKNE_EXPIRES_SECONDS,
  ALGORITHM,
} from "../constants/index.ts";

if (!ACCESS_TOKEN_SECRET_KEY) {
  throw new Error("Please set ACCESS_TOKEN_SECRET_KEY in .env");
}

const secretKey: string = ACCESS_TOKEN_SECRET_KEY;

export interface AccessTokenPayload extends JwtPayload {
  id: string;
  email: string;
}

const generateAccessToken = (
  id: string | Types.ObjectId,
  email: string,
): string => {
  return jwt.sign(
    {
      id: id.toString(),
      email,
    },
    secretKey,
    {
      expiresIn: ACCESS_TOKNE_EXPIRES_SECONDS,
      algorithm: ALGORITHM,
    },
  );
};

const validateAccessToken = (token: string): AccessTokenPayload | null => {
  try {
    const decoded = jwt.verify(token, secretKey, {
      algorithms: [ALGORITHM],
    });
    if (typeof decoded === "string" || !decoded) {
      return null;
    }
    return decoded as unknown as AccessTokenPayload;
  } catch {
    return null;
  }
};

export { generateAccessToken, validateAccessToken };
