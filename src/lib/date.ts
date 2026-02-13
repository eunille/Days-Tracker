export type DayStatus = "past" | "today" | "future";

export interface DayInfo {
  date: Date;
  dayOfYear: number;
  status: DayStatus;
  label: string;
}

export interface MonthGroup {
  name: string;
  shortName: string;
  days: DayInfo[];
}

function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function getDaysInYear(year: number): number {
  return isLeapYear(year) ? 366 : 365;
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function generateYearDays(year?: number): DayInfo[] {
  const now = new Date();
  const currentYear = year ?? now.getFullYear();
  const totalDays = getDaysInYear(currentYear);

  const todayMidnight = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
  );

  const days: DayInfo[] = [];

  for (let i = 0; i < totalDays; i++) {
    const date = new Date(currentYear, 0, i + 1);
    const dateMidnight = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
    );

    let status: DayStatus;
    if (dateMidnight.getTime() < todayMidnight.getTime()) {
      status = "past";
    } else if (dateMidnight.getTime() === todayMidnight.getTime()) {
      status = "today";
    } else {
      status = "future";
    }

    const label = date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    days.push({
      date,
      dayOfYear: i + 1,
      status,
      label,
    });
  }

  return days;
}

export function groupByMonth(days: DayInfo[]): MonthGroup[] {
  const groups: MonthGroup[] = [];

  for (let m = 0; m < 12; m++) {
    const monthDays = days.filter((d) => d.date.getMonth() === m);
    if (monthDays.length > 0) {
      groups.push({
        name: MONTH_NAMES[m],
        shortName: MONTH_SHORT[m],
        days: monthDays,
      });
    }
  }

  return groups;
}

export function getYearProgress(days: DayInfo[]): {
  dayNumber: number;
  totalDays: number;
  percentage: number;
} {
  const totalDays = days.length;
  const todayIndex = days.findIndex((d) => d.status === "today");
  const dayNumber =
    todayIndex !== -1
      ? todayIndex + 1
      : days.filter((d) => d.status === "past").length;
  const percentage = Math.round((dayNumber / totalDays) * 1000) / 10;

  return { dayNumber, totalDays, percentage };
}
