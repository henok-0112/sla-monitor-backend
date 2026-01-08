import { env } from "./env.js";

export const jwtConfig = {
  secret: env.JWT_SECRET,
  expiresIn: env.JWT_EXPIERS_IN,
};
