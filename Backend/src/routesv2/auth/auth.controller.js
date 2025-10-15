import express from "express";
import passport from "passport";
import AuthService from "./auth.service.js";
import ApiError from "../../error/ApiError.js";

const router = express.Router();

const authController = new AuthService();

/**
 *
 */
router.post("/signup", async (req, res) => {
  const { email, phone, password } = req.body;

  if (!email || email.trim().length === 0) {
    throw new ApiError("Email is required.", 400, "/auth/signup");
  }

  if (!phone || phone.trim().length === 0) {
    throw new ApiError("Phone no is required.", 400, "/auth/signup");
  }

  if (!password || password.trim().length < 4) {
    throw new ApiError(
      "Password need to be aleast 4 digit.",
      400,
      "/auth/signup"
    );
  }

  const result = await authController.signup(email, password, phone);
  res.status(200).json(result);
});

/**
 *This route needs
 * {
 * email:
 * password:
 * }
 * To authenticate user and return a jwt token.
 */
router.post(
  "/login",
  passport.authenticate("local", { session: false }),
  async (req, res) => {
    const token = await authController.login(req.user);
    res.status(200).json({ token });
  }
);

export default router;
