import { CreateDriver, UpdateDriver } from "../types/driverTypes";
import { DriverRepository } from "../repository/driverRepository";
import bcrypt from "bcrypt";

const driverRepository = new DriverRepository();

export class DriverService {
  async createDriver(driver: CreateDriver) {
    const isValid = /^[\w+.]+@\w+\.\w{2,}(?:\.\w{2})?$/.test(driver.email);
    if (!isValid) return "Email não é válido";

    //verificar se email já existe, se existe tem que retornar erro
    // driver.email => quero ver se já tem no banco
    const userExists = await driverRepository.getDriverByEmail(driver.email);
    if (userExists) {
      return "Email não é válido";
    }

    try {
      const hashedPassword = await bcrypt.hash(driver.password, 10);

      const newDriver = {
        name: driver.name,
        email: driver.email,
        password: hashedPassword,
        license: driver.license,
        rating: driver.rating,
      };

      return driverRepository.createDriver(newDriver);
    } catch (error: any) {
      throw new Error(error);
    }
  }

  async getDriver(id: string) {
    const driver = await driverRepository.getDriver(id);
    if (!driver) return "Motorista não encontrado";
    return driver;
  }

  async updateDriver(id: string, driver: UpdateDriver) {
    return driverRepository.updateDriver(id, driver);
  }

  async deleteDriver(id: string) {
    return driverRepository.deleteDriver(id);
  }
}
