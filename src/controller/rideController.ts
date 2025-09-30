import { RideService } from "../service/rideService";
import { Request, Response } from "express";

const rideService = new RideService();

export class RideController {
  async createRide(req: Request, res: Response) {
    const driverId = req.params.driverId;

    const result = await rideService.createRide(driverId);

    res.json(result);
  }

  async getRide(req: Request, res: Response) {
    const { id } = req.params;

    const result = await rideService.getRide(id);

    res.json(result);
  }

  async deleteRide(req: Request, res: Response) {
    const { id } = req.params;

    const result = await rideService.deleteRide(id);

    res.json(result);
  }
}
