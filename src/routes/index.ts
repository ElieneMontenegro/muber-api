import { Router } from "express";
import driversRouter from "./drivers";
import ridesRouter from "./rides";

const routes = Router();

routes.use("/drivers", driversRouter);
routes.use("/rides", ridesRouter);

export default routes;
