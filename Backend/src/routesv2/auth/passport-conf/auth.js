import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import db from "../../../db/index.js";
import { eq } from "drizzle-orm";
import { usersTable } from "../../../db/schemas/user.js";
import dotenv from "dotenv";

dotenv.config();

// Local strategy (login with username & password)
/**
 * When user sends the request in the /apiv2/auth/login
 * the request body must contain.
 * {
 * "email": "admin@example.com",
 * "password": "admin123"
 * }
 *
 */
passport.use(
  new LocalStrategy(
    { usernameField: "email", passwordField: "password" },
    async (email, password, done) => {
      try {
        const [user] = await db
          .select()
          .from(usersTable)
          .where(eq(usersTable.email, email));

        if (!user) return done(null, false, { message: "User not found" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return done(null, false, { message: "Wrong password" });

        return done(null, user);
      } catch (err) {
        return done(err);
      }
    }
  )
);

// JWT strategy (validate JWT)
/**
 * This will authenticate JWT for protected routes
 */
passport.use(
  new JwtStrategy(
    {
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: process.env.JWT_SECRET_KEY ?? "efjaajfpajfkafa",
    },
    async (payload, done) => {
      try {
        const [user] = await db
          .from(usersTable)
          .where(eq(usersTable.id, payload.id));

        if (!user) return done(null, false);
        return done(null, user);
      } catch (err) {
        return done(err, false);
      }
    }
  )
);

// Helper to sign JWT with extra claims
export const issueJWT = (user) => {
  const payload = {
    id: user.id,
    role: user.role,
    email: user.email,
    claims: {
      canEdit: user.role === "admin",
      canView: true,
    },
  };

  return jwt.sign(payload, process.env.JWT_SECRET_KEY, {
    expiresIn: process.env.JWT_EXPIRE_TIME,
  });
};
