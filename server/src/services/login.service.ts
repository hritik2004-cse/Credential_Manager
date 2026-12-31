import type { LoginDTO } from "../dto/login.dto.js";
import { AppError } from "../types/utils/appError.types.js";

export const loginService = async (data: LoginDTO) => {
  if (!data) {
    throw new AppError(404, "Data not provided");
  }
  return data;
};
