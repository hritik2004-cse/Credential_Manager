import type { Request } from "express";
import getLocation from "./get-location.js";
import getClientIP from "./get-client-ip.js";


export const loginMetadata = async (req: Request) => {
  const ip = getClientIP(req);
  const location = ip ? await getLocation(ip) : "Unknown Location";
  const deviceInfo = req.get("user-agent") || "Unknown Device";
  const loginTime = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
  });

  return { location, deviceInfo, loginTime };
};