import type { AccessTokenPayload } from "../utils/jwt_token.utils.ts";

declare global {
  namespace Express {
    interface Request {
      user?: AccessTokenPayload;
    }
  }
}
