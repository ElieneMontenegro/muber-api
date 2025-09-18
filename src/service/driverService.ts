import { CreateDriver, UpdateDriver } from "../types/driverTypes";
import { DriverRepository } from "../repository/driverRepository";

const driverRepository = new DriverRepository();

export class DriverService {
  async createDriver(driver: CreateDriver) {
    const isValid = /^[\w+.]+@\w+\.\w{2,}(?:\.\w{2})?$/.test(driver.email);
    if (!isValid) return "Email não é válido";

    return driverRepository.createDriver(driver);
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
