import { PrismaClient } from "@prisma/client";
import { CreateDriver, Driver, UpdateDriver } from "../types/driverTypes";

const prisma = new PrismaClient();

export class DriverRepository {
  async createDriver(driver: CreateDriver): Promise<Driver> {
    const user = await prisma.driver.create({ data: driver });

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      license: user.license,
      rating: user.rating,
      createdAt: user.createdAt,
    };
  }

  async getDriver(id: string) {
    return prisma.driver.findUnique({ where: { id } });
  }

  async getDriverByEmail(email: string) {
    return prisma.driver.findUnique({ where: { email } });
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
