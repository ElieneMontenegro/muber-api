import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export class AuthRepository {
  async getUserByEmail(email: string) {
    return prisma.driver.findFirst({ where: { email } });
  }
}
