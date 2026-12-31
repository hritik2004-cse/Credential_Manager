import type { Request } from "express";

const getHeaderValue = (
  value: string | string[] | undefined,
): string | undefined => {
  if (typeof value === "string") {
    return value.trim() || undefined;
  }

  return value?.[0]?.trim() || undefined;
};

const getClientIP = (req: Request): string | undefined => {
  const forwardedFor = getHeaderValue(req.headers["x-forwarded-for"]);

  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim();
  }

  return (
    getHeaderValue(req.headers["x-real-ip"]) ||
    getHeaderValue(req.headers["cf-connecting-ip"]) ||
    getHeaderValue(req.ip ? [req.ip] : undefined) ||
    getHeaderValue(req.socket.remoteAddress)
  );
};

export default getClientIP;
