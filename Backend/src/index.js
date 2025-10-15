import express from "express";
import dotenv from "dotenv";
import "express-async-errors"; // <---------- apply async error patch
import "./db/index.js";
import passport from "passport";
import "./routesv2/auth/passport-conf/auth.js";
import cors from "cors";
import path from "path";
import rootRouter from "./routesv2/root-route.js";
import { errorHandler } from "./middleware/global-error-handler.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

const allowedOrigins = [
  "http://localhost:5173",
  "http://insurancerater.ca",
  "https://insurancerater.ca",
  "https://www.insurancerater.ca",
  "https://app.insurancerater.ca",
];

app.use(
  cors({
    origin: function (origin, callback) {
      console.log("CORS Origin:", origin);
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(passport.initialize());

const __dirname = path.resolve(); // Required for ES modules
app.use(express.static(path.join(__dirname, "public"))); // Adjust if dist is elsewhere

app.use("/apiv2", rootRouter);

app.use(errorHandler); //global error handler

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html")); // Adjust path if needed
});

app.listen(PORT, () => {
  console.log(`Server running at http://127.0.0.1:${PORT}`);
});

export default app;
