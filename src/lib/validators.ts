import { isFutureDay, isWorkday, isoDate, parseDay } from "@/lib/dates";
import { isStopTime } from "@/lib/late";

export type DayInput = {
  loggedOn: Date;
  score: number;
  late: boolean;
  note: string;
};

export function parseDayForm(formData: FormData): { ok: true; data: DayInput } | { ok: false; error: string } {
  const loggedOn = parseDay(String(formData.get("loggedOn") || ""));
  const scoreRaw = String(formData.get("score") ?? "").trim();
  const lateRaw = String(formData.get("late") || "");
  const note = String(formData.get("note") || "").trim().slice(0, 500);

  if (!loggedOn) return { ok: false, error: "Enter the workday you are logging, as a calendar date." };
  if (!isWorkday(loggedOn)) return { ok: false, error: "Late Desk stores Monday to Friday. Weekends stay off the week row." };
  if (isFutureDay(loggedOn)) return { ok: false, error: "The workday cannot be in the future." };
  if (!/^\d+$/.test(scoreRaw)) return { ok: false, error: "The workload score is a whole number from 1 to 10." };
  const score = Number(scoreRaw);
  if (score < 1 || score > 10) return { ok: false, error: "The workload score is a whole number from 1 to 10." };
  if (lateRaw !== "yes" && lateRaw !== "no") {
    return { ok: false, error: "Mark whether you worked past the stop time: yes or no." };
  }

  return { ok: true, data: { loggedOn, score, late: lateRaw === "yes", note } };
}

export function parseStopTime(value: FormDataEntryValue | null) {
  const stopTime = String(value || "").trim();
  if (!isStopTime(stopTime)) return null;
  return stopTime;
}

export function cleanEmail(value: FormDataEntryValue | null) {
  return String(value || "").trim().toLowerCase();
}

export function validEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 160;
}

export function cleanText(value: FormDataEntryValue | null, max: number) {
  return String(value || "").trim().slice(0, max);
}

export function slugify(value: string) {
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug || "note";
}

export function safeNext(value: FormDataEntryValue | null) {
  if (typeof value !== "string") return "/dashboard";
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\") || value.includes("://")) {
    return "/dashboard";
  }
  if (value.startsWith("/login") || value.startsWith("/register")) return "/dashboard";
  return value;
}

export function localPath(value: FormDataEntryValue | null) {
  const path = String(value || "").trim();
  if (!path.startsWith("/") || path.startsWith("//") || path.includes("..") || path.includes("\\") || path.length > 180) {
    return null;
  }
  return path;
}

export function dayDateValue(date: Date) {
  return isoDate(date);
}
