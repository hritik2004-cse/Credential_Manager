import type { Request } from "express";
import env from "../config/env.config.js";
import transporter from "../config/email.config.js";
import { loginMetadata } from "../utils/loginMetadata.js";
import loginTemplate from "../templates/login.template.js";
import type {
  LoginEmailData,
  SendEmailData,
} from "../types/services/email.service.js";

const sendEmailService = ({ to, subject, template }: SendEmailData) => {
  return transporter.sendMail({
    from: env.smtpUser,
    to: to,
    html: template,
    subject: subject,
  });
};

export const sendLoginMail = async(
  { name, email }: LoginEmailData,
  req: Request,
) => {
  const metaData = await loginMetadata(req);
  sendEmailService({
    to: email,
    subject: `New sign-in to your ${email} account`,
    template: loginTemplate({ name: name, ...metaData }),
  });
};

export default sendEmailService;
