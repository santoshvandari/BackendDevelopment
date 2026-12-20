import type { NextFunction, Request, Response } from "express";
import { validateAccessToken } from "../utils/index.ts";

const verifyJWT = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    const bearerToken = authHeader?.startsWith("Bearer ")
      ? authHeader.slice(7)
      : null;

    const token =
      (req.cookies as Record<string, string | undefined> | undefined)
        ?.access_token || bearerToken;
    if (!token) {
      throw new Error();
    }
    const decodedToken = validateAccessToken(token);
    if (!decodedToken) {
      throw new Error();
    }
    req.user = decodedToken;
    next();
  } catch {
    res.status(401).json({ message: "Invalid Access Token" });
  }
};

export { verifyJWT };
