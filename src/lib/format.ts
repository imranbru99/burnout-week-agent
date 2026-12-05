import { isoDate } from "@/lib/dates";

export function longDate(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function shortDate(date: Date) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(date);
}

export function dateInputValue(date: Date) {
  return isoDate(date);
}

export function formatAverage(value: number) {
  return value.toFixed(1);
}

export function explainQueryError(code: string) {
  switch (code) {
    case "confirm":
      return "Tick the confirm box before removing that record.";
    case "self":
      return "You cannot delete the account you are signed in with.";
    case "last-admin":
      return "Keep at least one active admin.";
    case "description":
      return "That text needs a few more words before it can be saved.";
    case "email":
      return "Enter a valid support email.";
    case "person":
      return "Choose a person on this desk.";
    case "week":
      return "Enter a valid calendar day inside the week you want to file.";
    case "path":
      return "The media path must be a local path that starts with a single slash.";
    case "stop":
      return "Stop time uses 24-hour HH:MM, such as 18:00.";
    default:
      return "";
  }
}

export function one(value: string | string[] | undefined) {
  return typeof value === "string" ? value : "";
}
