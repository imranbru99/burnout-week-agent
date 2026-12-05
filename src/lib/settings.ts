import { prisma } from "@/lib/db";

export async function getSetting(key: string, fallback = "") {
  const row = await prisma.setting.findUnique({ where: { key } });
  return row?.value ?? fallback;
}

export async function lateEnabled() {
  return (await getSetting("lateEnabled", "true")) === "true";
}

export async function publicBrand() {
  const [companyName, supportEmail, deskName] = await Promise.all([
    getSetting("companyName", "Late Desk"),
    getSetting("supportEmail", "hello@latedesk.test"),
    getSetting("deskName", "Stop desk"),
  ]);
  return { companyName, supportEmail, deskName };
}
