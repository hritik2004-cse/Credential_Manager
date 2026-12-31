import type { LocationData } from "../types/utils/location.types.js";

type IpApiResponse = {
  status: "success" | "fail";
  city?: string;
  regionName?: string;
  country?: string;
};

const getLocation = async (
  ip: string,
): Promise<"localHost" | "Unknown Location" | LocationData> => {
  if (ip === "::1" || ip === "127.0.0.1" || !ip) {
    return "localHost";
  }
  try {
    const response = await fetch(
      `http://ip-api.com/json/${ip}?fields=status,city,regionName,country`,
    );
    const data = (await response.json()) as IpApiResponse;

    if (data.status === "success") {
      return {
        city: data.city || "Unknown",
        region: data.regionName || "Unknown",
        country: data.country || "Unknown",
      };
    }
    return "Unknown Location";
  } catch (error) {
    return "Unknown Location";
  }
};

export default getLocation;
