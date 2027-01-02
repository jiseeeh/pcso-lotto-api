import { LOCALE, LOCALE_OPTIONS, MONTHS } from "../../../results/_constants";
import type { Month } from "../../../results/results-enum";

const decomposeDateString = (date: string) => {
  const [month, day, year] = date.split("-");
  const givenMonth = month.toLowerCase() as Month;
  const givenMonthIndex = MONTHS.indexOf(givenMonth);

  return { month, day, year, givenMonthIndex };
};

export const parseDate = (date: string): Date => {
  const { day, year, givenMonthIndex, month } = decomposeDateString(date);

  if (givenMonthIndex === -1) throw new Error(`Invalid month: ${month}`);

  return new Date(parseInt(year, 10), givenMonthIndex, parseInt(day, 10));
};

export const isSameDate = (dateA: Date, dateB: Date) =>
  dateA.getFullYear() === dateB.getFullYear() &&
  dateA.getMonth() === dateB.getMonth() &&
  dateA.getDate() === dateB.getDate();

export const isWithinMonthDays = (date: string) => {
  const { day, year, givenMonthIndex } = decomposeDateString(date);
  // ? setting day as 0 rolls back the month so having it correctly indexed will get the prev month
  const monthDays = new Date(
    parseInt(year, 10),
    givenMonthIndex + 1,
    0,
  ).getDate();

  const parsedDay = parseInt(day, 10);

  return parsedDay >= 1 && parsedDay <= monthDays;
};

export const isWithinValidDate = (date: string) => {
  // june-3-2024
  const earliestMonthIndex = 6;
  const earliestDay = 3;
  const earliestYear = 2024;
  const earliestDate = new Date(
    earliestYear,
    earliestMonthIndex - 1,
    earliestDay,
  );

  const { day, year, givenMonthIndex } = decomposeDateString(date);

  const givenDate = new Date(
    parseInt(year, 10),
    givenMonthIndex,
    parseInt(day, 10),
  );

  return givenDate >= earliestDate;
};

export const isAFutureDate = (date: string) => {
  const now = parseDate(getToday());

  const { day, year, givenMonthIndex } = decomposeDateString(date);

  const givenDate = new Date(
    parseInt(year, 10),
    givenMonthIndex,
    parseInt(day, 10),
  );

  return givenDate <= now;
};

export const getToday = (): string => {
  const [month, day, year] = new Date()
    .toLocaleDateString(LOCALE, LOCALE_OPTIONS) // M/D/YYYY
    .split("/");

  return `${MONTHS[Number(month) - 1]}-${day}-${year}`;
};

export const isToday = (date: string): boolean => date === getToday();
