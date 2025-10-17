import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

interface JwtPayload {
  id: string;
  email: string;
}

declare module "express-serve-static-core" {
  interface Request {
    user: JwtPayload;
  }
}

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // 1 - pegar o token do header da requisição
  const authHeader = req.headers["authorization"];
  console.log("authHeader :>> ", authHeader);
  const token = authHeader && authHeader.split(" ")[1]; // formato: "Bearer token"

  if (!token) {
    return res.status(401).json({ error: "Token não fornecido." });
  }

  try {
    if (!process.env.JWT_SECRET) {
      return res
        .status(500)
        .json({ error: "Houve um problema na identificação do token" });
    }
    // 2 - verificar token
    const decoded = jwt.verify(token, process.env.JWT_SECRET) as JwtPayload;

    // 3 - guardar info do usuário para usar nas rotas
    req.user = decoded;

    // 4 - deixar a requisição seguir para o próximo (controller)
    next();
  } catch (error) {
    return res.status(403).json({ error: "Token inválido ou expirado." });
  }
};
