import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt";

interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

export const authenticate = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    console.log("Authorization header:", authHeader ? "Present" : "Missing");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      console.log("Authentication failed: No Bearer token");
      return res
        .status(401)
        .json({ message: "Não autorizado. Token não fornecido." });
    }

    // Get token from Bearer token
    const token = authHeader.split(" ")[1];

    // Verify token
    console.log("Verifying token...");
    const decoded = verifyToken(token);

    if (!decoded) {
      console.log("Authentication failed: Invalid token");
      return res.status(401).json({ message: "Token inválido ou expirado." });
    }

    console.log("Authentication successful for user:", decoded.email);
    // Add user to request
    req.user = {
      id: decoded.id,
      email: decoded.email,
      role: decoded.role,
    };

    next();
  } catch (error) {
    console.error("Authentication error:", error);
    return res
      .status(401)
      .json({ message: "Não autorizado. Falha na autenticação." });
  }
};

export const authorizeAdmin = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  if (!req.user) {
    return res
      .status(401)
      .json({ message: "Não autorizado. Autenticação necessária." });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Acesso negado. Permissão de administrador necessária.",
    });
  }

  next();
};
