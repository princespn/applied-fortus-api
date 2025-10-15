import express from "express";
import passport from "passport";
import authorizeRole from "../auth/passport-conf/role-auth-middleware.js";
import AdminService from "./admin.service.js";
import ApiError from "../../error/ApiError.js";
import { fileURLToPath } from "url";
import multer from "multer";
import path from "path";
import fs from "fs";

const router = express.Router();
const adminService = new AdminService();

/**
 * Middlware will authenticate the admin role and sends no users details
 * base on the query parameter
 *  url=== localhost:8080?users=10&pageno=2
 */
router.get(
  "/get-users",
  passport.authenticate("jwt", { session: false }),
  authorizeRole(["admin"]),
  async (req, res) => {
    const noUsers = req.query.users;
    const pageNo = req.query.pageno;
    const users = await adminService.getUsers(noUsers, pageNo);

    res.status(200).json(users);
  }
);

router.get(
  "/get-user/:id",
  passport.authenticate("jwt", { session: false }),
  authorizeRole(["admin"]),
  async (req, res) => {
    const userId = req.params.id;
    if (!quoteId)
      throw new ApiError("You need to provide user id.", 400, "/get-user");

    const user = await adminService.getUserById(userId);
    res.status(200).json(user);
  }
);

// url=== localhost:8080?users=10&pageno=2
router.get(
  "/get-quotes",
  passport.authenticate("jwt", { session: false }),
  authorizeRole(["admin"]),
  async (req, res) => {
    const noQuotes = req.query.quotes;
    const pageNo = req.query.pageno;

    const users = await adminService.getQuotes(noQuotes, pageNo);

    res.status(200).json(users);
  }
);
/**
 * Get quote by id
 *  url=== localhost:8080/apiv2/get-quote/02902ufnfkjjskb
 */
router.get(
  "/get-quote/:quoteId",
  passport.authenticate("jwt", { session: false }),
  authorizeRole(["admin"]),
  async (req, res) => {
    const quoteId = req.params.quoteId;
    if (!quoteId)
      throw new ApiError("You need to provide id.", 400, "/get-quote");

    const quote = await adminService.getQuotesById(quoteId);

    res.status(200).json(users);
  }
);

/**
 * upload policy documents by admin
 */
/**
 * Upload documnet
 */

// ===== Setup =====
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ==== Ensure upload folder exists ====
const uploadDir = path.join(__dirname, "../../public/policy");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// ==== Multer storage config ====
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const quoteId = req.params.quoteId;
    const timestamp = Date.now();
    const ext = path.extname(file.originalname);
    cb(null, `${quoteId}_${timestamp}${ext}`);
  },
});

const upload = multer({ storage });

router.post(
  "/upload-policy/:quoteId",
  passport.authenticate("jwt", { session: false }),
  authorizeRole(["admin"], upload.single("file")),
  async (req, res) => {
    const quoteId = req.params.quoteId;
    if (!quoteId)
      throw new ApiError("You need to provide id.", 400, "/get-quote");

    const policyDocs = await adminService.uploadPolicy(quoteId);
    res.status(200).json(policyDocs);
  }
);

export default router;
