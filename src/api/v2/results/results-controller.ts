import type { Request, Response } from "express";

import { RESULTS_BY_DATE_URL } from "../../results/_constants";
import { extractGameResults } from "./results-parser";
import { getToday } from "./utils/date";

// The summary page can omit draws that are still on standby after midnight.
const sendResultsForDate = async (date: string, res: Response) => {
  const data = await extractGameResults({
    url: `${RESULTS_BY_DATE_URL}${date}/`, // without the slash the site redirects
    date,
  });

  res.status(200).send(data);
};

export const getResultsToday = (_req: Request, res: Response) =>
  sendResultsForDate(getToday(), res);

export const getResultsByDate = (req: Request, res: Response) =>
  sendResultsForDate(req.params.date, res);
