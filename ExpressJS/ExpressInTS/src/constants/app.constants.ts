export const DATABASE_NAME = "todos";

export const ACCESS_TOKEN_SECRET_KEY = process.env.ACCESS_TOKEN_SECRET_KEY;

export const ACCESS_TOKNE_EXPIRES_SECONDS =
  Number(process.env.ACCESS_TOKNE_EXPIRES_MINUTES || 30) * 60;

export const ALGORITHM = "HS256" as const;
