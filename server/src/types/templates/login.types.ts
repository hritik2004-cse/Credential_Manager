import type { LocationData } from "../utils/location.types.js";

export type LoginTemplates = {
  name: string;
  loginTime: string;
  location: LocationData | "localHost" | "Unknown Location";
  deviceInfo: string;
};
