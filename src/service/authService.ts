import { AuthRepository } from "../repository/authRepository";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import dotenv from "dotenv";

dotenv.config();

const authRepository = new AuthRepository();

export class AuthService {
  async login(email: string, password: string) {
    //conferir se email existe
    const user = await authRepository.getUserByEmail(email);

    if (!user) {
      throw new Error("Usuário não encontrado");
    }

    //verificar senha
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new Error("Dados inválidos");
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("Houve um problema na identificação do token");
    }

    //gerar token (chave de acesso)
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    return token;
  }
}
