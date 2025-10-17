import { CreateDriver, UpdateDriver } from "../types/driverTypes";
import { DriverService } from "../service/driverService";
import { Request, Response } from "express";

const driverService = new DriverService();

export class DriverController {
  async createDriver(req: Request, res: Response) {
    const driver: CreateDriver = req.body;

    try {
      const result = await driverService.createDriver(driver);

      res.json(result);
    } catch (error) {
      res.json(error);
    }
  }

  async getDriver(req: Request, res: Response) {
    const { id } = req.user;

    const result = await driverService.getDriver(id);

    res.json(result);
  }

  async updateDriver(req: Request, res: Response) {
    const driver: UpdateDriver = req.body;
    const { id } = req.params;

    const result = await driverService.updateDriver(id, driver);

    res.json(result);
  }

  async deleteDriver(req: Request, res: Response) {
    const { id } = req.params;

    const result = await driverService.deleteDriver(id);

    res.json(result);
  }
}
