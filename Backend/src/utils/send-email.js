import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

async function sendEmail(to, subject, html) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: false,
    auth: {
      user: process.env.SMTP_USER_NAME,
      pass: process.env.SMTP_PASSWORD,
    },
  });

  const res = await transporter.sendMail({
    from: process.env.SMTP_USER_NAME,
    to,
    subject,
    html,
  });

  return res;
}
