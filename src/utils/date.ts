/**
 * Date helpers. Everything stored in IndexedDB is an ISO-8601 string in UTC;
 * all formatting and day-boundary logic runs in the user's local timezone.
 */

export function nowISO(): string {
  return new Date().toISOString();
}

export function toDate(value: string | number | Date | null | undefined): Date | null {
  if (value === null || value === undefined || value === "") return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function startOfDay(value: Date = new Date()): Date {
  const date = new Date(value);
  date.setHours(0, 0, 0, 0);
  return date;
}

export function endOfDay(value: Date = new Date()): Date {
  const date = new Date(value);
  date.setHours(23, 59, 59, 999);
  return date;
}

export function addDays(value: Date | string, days: number): Date {
  const date = toDate(value) ?? new Date();
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function isSameDay(a: Date | string | null, b: Date | string | null): boolean {
  const left = toDate(a);
  const right = toDate(b);
  if (!left || !right) return false;
  return (
    left.getFullYear() === right.getFullYear() &&
    left.getMonth() === right.getMonth() &&
    left.getDate() === right.getDate()
  );
}

export function isToday(value: string | Date | null | undefined): boolean {
  return isSameDay(value ?? null, new Date());
}

export function isTomorrow(value: string | Date | null | undefined): boolean {
  return isSameDay(value ?? null, addDays(new Date(), 1));
}

export function isYesterday(value: string | Date | null | undefined): boolean {
  return isSameDay(value ?? null, addDays(new Date(), -1));
}

export function isPast(value: string | Date | null | undefined): boolean {
  const date = toDate(value);
  return date ? date.getTime() < Date.now() : false;
}

/** A due date counts as overdue once its day has passed. */
export function isOverdue(value: string | Date | null | undefined): boolean {
  const date = toDate(value);
  if (!date) return false;
  return startOfDay(date).getTime() < startOfDay(new Date()).getTime();
}

export function daysBetween(from: Date | string, to: Date | string = new Date()): number {
  const a = startOfDay(toDate(from) ?? new Date());
  const b = startOfDay(toDate(to) ?? new Date());
  return Math.round((b.getTime() - a.getTime()) / 86_400_000);
}

export function startOfWeek(value: Date = new Date()): Date {
  const date = startOfDay(value);
  const day = date.getDay();
  const diff = day === 0 ? -6 : 1 - day; // Monday-first
  date.setDate(date.getDate() + diff);
  return date;
}

export function dayKey(value: Date | string): string {
  const date = toDate(value) ?? new Date();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function formatDate(
  value: string | Date | null | undefined,
  options: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" },
): string {
  const date = toDate(value);
  if (!date) return "";
  return new Intl.DateTimeFormat(undefined, options).format(date);
}

export function formatTime(value: string | Date | null | undefined): string {
  const date = toDate(value);
  if (!date) return "";
  return new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(date);
}

export function formatWeekday(value: string | Date | null | undefined): string {
  const date = toDate(value);
  if (!date) return "";
  return new Intl.DateTimeFormat(undefined, { weekday: "short" }).format(date);
}

/** Human friendly due-date label: Today · Tomorrow · Yesterday · Mon · Mar 4 */
export function formatDue(value: string | Date | null | undefined): string {
  const date = toDate(value);
  if (!date) return "";
  if (isToday(date)) return "Today";
  if (isTomorrow(date)) return "Tomorrow";
  if (isYesterday(date)) return "Yesterday";
  const diff = daysBetween(new Date(), date);
  if (diff > 1 && diff < 7) return formatWeekday(date);
  const sameYear = date.getFullYear() === new Date().getFullYear();
  return formatDate(date, sameYear ? { month: "short", day: "numeric" } : { month: "short", day: "numeric", year: "numeric" });
}

export function formatRelative(value: string | Date | null | undefined): string {
  const date = toDate(value);
  if (!date) return "";
  const diffSeconds = Math.round((Date.now() - date.getTime()) / 1000);
  if (diffSeconds < 45) return "Just now";
  const minutes = Math.round(diffSeconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days}d ago`;
  return formatDate(date, { month: "short", day: "numeric" });
}

export type Greeting = "morning" | "afternoon" | "evening";

export function getGreeting(value: Date = new Date()): Greeting {
  const hour = value.getHours();
  if (hour < 12) return "morning";
  if (hour < 18) return "afternoon";
  return "evening";
}

/** `yyyy-mm-dd` in local time for `<input type="date">`. */
export function toDateInputValue(value: string | Date | null | undefined): string {
  const date = toDate(value);
  if (!date) return "";
  return dayKey(date);
}

/** Local midnight for a `yyyy-mm-dd` input value, as an ISO string. */
export function fromDateInputValue(value: string): string | null {
  if (!value) return null;
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return null;
  return new Date(year, month - 1, day, 0, 0, 0, 0).toISOString();
}
