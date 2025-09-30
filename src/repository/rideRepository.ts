import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export class RideRepository {
  async createRide(driverId: string) {
    return prisma.ride.create({
      data: { driverId },
    });
  }

  async getRide(id: string) {
    return prisma.ride.findUnique({
      where: { id },
      include: { driver: true },
    });
  }

  async deleteRide(id: string) {
    return prisma.ride.delete({
      where: { id },
      include: { driver: true },
    });
  }
}
