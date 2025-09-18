import { Request, Response, Router } from "express";
import { DriverController } from "../controller/driverController";

const driversRouter = Router();

const driverController = new DriverController();

driversRouter.post("/", driverController.createDriver);
driversRouter.get("/:id", driverController.getDriver);
driversRouter.put("/:id", driverController.updateDriver);
driversRouter.delete("/:id", driverController.deleteDriver);

export default driversRouter;
