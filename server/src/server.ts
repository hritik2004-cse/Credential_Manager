import chalk from "chalk";
import { app } from "./app.js";
import env from "./config/env.config.js";
import connectDB from "./config/db.config.js";

const port: number = env.port;
const startServer = async () => {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(chalk.blueBright(`App is running on port: ${port}`));
    });
  } catch (error) {
    if (error instanceof Error) {
      console.log(
        chalk.redBright(`MongoDB connection error: ${error.message}`),
      );
    }
  }
};

startServer();
