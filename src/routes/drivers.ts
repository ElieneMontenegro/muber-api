import { Router } from "express";
import { DriverController } from "../controller/driverController";
import { authMiddleware } from "../middlewares/authMiddleware";

const driversRouter = Router();

const driverController = new DriverController();

driversRouter.post("/", driverController.createDriver);
driversRouter.get("/", authMiddleware, driverController.getDriver);
driversRouter.put("/:id", driverController.updateDriver);
driversRouter.delete("/:id", driverController.deleteDriver);

export default driversRouter;
