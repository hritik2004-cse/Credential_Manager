import dotenv from "dotenv";
import path from "node:path";

const envPath = path.resolve(process.cwd(), ".env");
dotenv.config({
  path: envPath,
  quiet: true,
});

const PORT = Number(process.env.PORT);
const SMTP_PORT = Number(process.env.SMTP_PORT);
const { MONGODB_URI, SMTP_HOST, SMTP_PASS, SMTP_USER } = process.env;

if (!Number.isInteger(PORT)) {
  throw new Error("Port number is not defined.");
}

if (!MONGODB_URI) {
  throw new Error("MongoDB URI is not defined.");
}

// SMTP configurations
if (!Number.isInteger(SMTP_PORT)) {
  throw new Error("SMTP port number is not defined.");
}

if (!SMTP_HOST) {
  throw new Error("SMTP host is not defined");
}

if (!SMTP_PASS) {
  throw new Error("SMTP password is not defined");
}

if (!SMTP_USER) {
  throw new Error("SMTP user is not defined");
}

const env = {
  port: PORT,
  smtpPort: SMTP_PORT,
  smtpHost: SMTP_HOST,
  smtpPass: SMTP_PASS,
  smtpUser: SMTP_USER,
  mongodbUri: MONGODB_URI,
};

export default env;
