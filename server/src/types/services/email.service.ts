import type { Request } from "express";

export type SendEmailData = {
  to: string;
  subject: string;
  template: string;
};

export type LoginEmailData = {
  name: string;
  email: string;
  req?: Request;
};
