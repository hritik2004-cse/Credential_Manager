import { Router } from "express";
import { loginSchema } from "../dto/login.dto.js";
import { Login } from "../controller/login.controller.js";
import verifySchema from "../middlewares/verifySchema.middleware.js";

const authRouter: Router = Router();

authRouter.route("/login").post(verifySchema(loginSchema), Login);

export default authRouter;
