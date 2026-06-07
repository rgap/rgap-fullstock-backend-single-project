import express from "express";
import morgan from "morgan";
import routes from "@/routes.js";
import sessionMiddleware from "@/middlewares/session.middleware.js";
import {
  notFoundHandler,
  errorHandler,
} from "@/middlewares/error.middleware.js";

const app = express();

app.use(morgan("dev"));
app.use(express.json());
app.use(sessionMiddleware);

app.use(routes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
