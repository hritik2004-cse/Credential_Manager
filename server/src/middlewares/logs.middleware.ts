import fs from "fs";
import path from "path";
import chalk from "chalk";
import { appLogPath } from "../utils/log-path.js";
import type { Request, Response, NextFunction } from "express";

const logRequests = (req: Request, res: Response, next: NextFunction) => {
  if (!fs.existsSync(appLogPath)) {
    fs.mkdirSync(path.dirname(appLogPath), { recursive: true });
    fs.writeFileSync(appLogPath, "");
  }

  try {
    const { statusCode } = res;
    const dateCon = new Date();
    const { ip, method, url } = req;
    const date = dateCon.toLocaleDateString();
    const time = dateCon.toLocaleTimeString();

    const data = `[${date} ${time}]: ${url} ${ip} ${method} ${statusCode}\n`;
    fs.appendFileSync(appLogPath, data);
    next();
  } catch (error) {
    if (error instanceof Error) {
      console.log(chalk.redBright(`Unable to add log: ${error.message}`));
    }
  }
};

export default logRequests;
