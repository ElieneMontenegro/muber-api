import { RideRepository } from "../repository/rideRepository";

const rideRepository = new RideRepository();

export class RideService {
  async createRide(driverId: string) {
    return rideRepository.createRide(driverId);
  }

  async getRide(id: string) {
    const ride = await rideRepository.getRide(id);
    if (!ride) return "Corrida não encontrada";
    return ride;
  }

  async deleteRide(id: string) {
    return rideRepository.deleteRide(id);
  }
}
