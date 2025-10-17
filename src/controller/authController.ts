import { AuthService } from "../service/authService";
import { Request, Response } from "express";

const authService = new AuthService();

export class AuthController {
  async login(req: Request, res: Response) {
    const { email, password } = req.body;

    try {
      const result = await authService.login(email, password);
      res.status(200).send({ token: result });
    } catch (error: any) {
      console.log("error :>> ", error);
      res.status(500).send({ error: error.message });
    }
  }
}
