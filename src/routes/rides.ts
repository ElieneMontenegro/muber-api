import { Router } from "express";
import { RideController } from "../controller/rideController";

const ridesRouter = Router();

const rideController = new RideController();

ridesRouter.post("/:driverId", rideController.createRide);
ridesRouter.get("/:id", rideController.getRide);
ridesRouter.delete("/:id", rideController.deleteRide);

export default ridesRouter;
