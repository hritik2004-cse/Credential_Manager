import chalk from "chalk";
import mongoose from "mongoose";
import env from "./env.config.js";

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(env.mongodbUri);
    const connectionHost = connectionInstance.connection.host;
    console.log(
      chalk.greenBright(
        `MongoDB connected successfully on host: ${connectionHost}`,
      ),
    );
  } catch (error) {
    if (error instanceof Error) {
      console.log(
        chalk.redBright(`MongoDB connection error: ${error.message}`),
      );
    }
  }
};

export default connectDB;
