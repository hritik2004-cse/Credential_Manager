import type { Request, Response } from "express";
import { AppError } from "../types/utils/appError.types.js";
import { loginService } from "../services/login.service.js";
import { sendLoginMail } from "../services/email.service.js";

export const Login = async (req: Request, res: Response) => {
  try {
    const data = await loginService(req.body);
    await sendLoginMail({ name: data.name, email: data.email }, req);

    return res
      .status(200)
      .json({ success: true, message: "Login success", data });
  } catch (error) {
    throw new AppError(500, "Internal server error");
  }
};