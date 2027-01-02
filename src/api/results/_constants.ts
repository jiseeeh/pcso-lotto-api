import { GameID, Month } from "./results-enum";

export const RESULTS_BY_DATE_URL =
  "https://www.lottopcso.com/pcso-lotto-result-";

export const GAME_IDS = [
  GameID.ULTRALOTTO_6_58,
  GameID.GRANDLOTTO_6_55,
  GameID.SUPERLOTTO_6_49,
  GameID.MEGALOTTO_6_45,
  GameID.LOTTO_6_42,
  GameID.LOTTO_6D,
  GameID.LOTTO_4D,
  GameID.LOTTO_3D,
  GameID.LOTTO_2D,
  GameID.STL_SWER3,
  GameID.SLT_SWER3_LAPU_LAPU_CITY,
  GameID.SLT_SWER3_MANDAUE_CITY,
];

export const MONTHS = [
  Month.JANUARY,
  Month.FEBRUARY,
  Month.MARCH,
  Month.APRIL,
  Month.MAY,
  Month.JUNE,
  Month.JULY,
  Month.AUGUST,
  Month.SEPTEMBER,
  Month.OCTOBER,
  Month.NOVEMBER,
  Month.DECEMBER,
];

export const LOCALE = "en-PH";
export const LOCALE_OPTIONS = {
  timeZone: "Asia/Manila",
};
