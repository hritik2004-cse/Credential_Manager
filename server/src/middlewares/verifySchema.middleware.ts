import { z, type ZodType } from "zod";
import type { Request, Response, NextFunction } from "express";

const verifySchema = (schema: ZodType) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const response = z.safeParse(schema, req.body);

      if (response.error) {
        return res.status(401).json({
          success: false,
          message: "Validation error",
          error: z.treeifyError,
        });
      }

      req.body = response.data;
      next();
    } catch (error) {
      return res
        .status(500)
        .json({ success: false, message: "Internal server error" });
    }
  };
};

export default verifySchema;
