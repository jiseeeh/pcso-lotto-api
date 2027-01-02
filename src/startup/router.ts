import type { Express } from "express";
import { resultsRouterV2 } from "../api/v2/results/results-route";

export const routerSetup = (app: Express) => {
  app.use("/api/health", (_, res) =>
    res.status(200).send("Nothing exploded yet"),
  );
  app.use("/api/results/today", (_, res) =>
    res.status(301).redirect("/api/v2/results/today"),
  );
  app.use("/api/v1", (_, res) =>
    res.status(410).json({
      message: "v1 has been removed, please use v2. See /api/v2/docs",
    }),
  );
  app.use("/api/v2/results", resultsRouterV2);
};
