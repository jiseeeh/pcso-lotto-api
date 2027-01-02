import type { Express } from "express";
import swaggerUi from "swagger-ui-express";

import { openapiSpecsV2 } from "../api/v2/docs/results-openapi-specs";

export const swaggerSetup = (app: Express) => {
  app.use(
    "/api/v2/docs",
    swaggerUi.serveFiles(openapiSpecsV2),
    swaggerUi.setup(openapiSpecsV2),
  );
};
