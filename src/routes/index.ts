import { Router } from "express";
import driversRouter from "./drivers";
import ridesRouter from "./rides";
import authRouter from "./auth";

const routes = Router();

routes.use("/drivers", driversRouter);
routes.use("/rides", ridesRouter);
routes.use("/auth", authRouter);

export default routes;
