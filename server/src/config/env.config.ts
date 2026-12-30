import dotenv from "dotenv";
import path from "node:path";

const envPath = path.resolve(process.cwd(), ".env");
dotenv.config({
  path: envPath,
  quiet: true,
});

const PORT = Number(process.env.PORT);
const { MONGODB_URI } = process.env;

if (!Number.isInteger(PORT)) {
  throw new Error("Port number is not defined.");
}

if (!MONGODB_URI) {
  throw new Error("MongoDB URi is not defined.");
}

const env = {
  port: PORT,
  mongodbUri: MONGODB_URI,
};

export default env;
