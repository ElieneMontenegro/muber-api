import { PrismaClient } from "@prisma/client";
import { CreateDriver, UpdateDriver } from "../types/driverTypes";

const prisma = new PrismaClient();

export class DriverRepository {
  async createDriver(driver: CreateDriver) {
    return prisma.driver.create({ data: driver });
  }

  async getDriver(id: string) {
    return prisma.driver.findUnique({ where: { id } });
  }

  async updateDriver(id: string, driver: UpdateDriver) {
    return prisma.driver.update({
      data: driver,
      where: { id },
    });
  }

  async deleteDriver(id: string) {
    return prisma.driver.delete({ where: { id } });
  }
}
