import { headers } from "next/headers";

export const getBaseUrl = async () => {
  const header = await headers();
  const host = header.get("x-forwarded-host") ?? header.get("host");
  const proto = header.get("x-forwarded-proto") ?? "http";
  return `${proto}://${host}`;
};
