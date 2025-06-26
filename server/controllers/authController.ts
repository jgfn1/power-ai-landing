import { Request, Response } from "express";
import User from "../models/User";
import { generateToken } from "../utils/jwt";
import Activity from "../models/Activity";

// Register a new user
export const register = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { name, email, password, role } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Este email já está em uso." });
    }

    // Create new user
    const user = new User({
      name,
      email,
      password,
      role: role || "user", // Default to 'user' if not specified
    });

    await user.save();

    // Create activity log
    await Activity.create({
      type: "newUser",
      title: "Novo usuário registrado",
      description: `${name} (${email}) se registrou na plataforma.`,
    });

    // Generate token
    const token = generateToken(user);

    return res.status(201).json({
      message: "Usuário registrado com sucesso.",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Error registering user:", error);
    return res.status(500).json({ message: "Erro ao registrar usuário." });
  }
};

// Log in a user
export const login = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { email, password } = req.body;

    // Check if email and password are provided
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email e senha são obrigatórios." });
    }

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Credenciais inválidas." });
    }

    // Check if password is correct
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Credenciais inválidas." });
    }

    // Generate token
    const token = generateToken(user);

    return res.status(200).json({
      message: "Login realizado com sucesso.",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Error during login:", error);
    return res.status(500).json({ message: "Erro ao fazer login." });
  }
};

// Get current user
export const getCurrentUser = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    // @ts-expect-error - user was added by auth middleware
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Não autorizado." });
    }

    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "Usuário não encontrado." });
    }

    return res.status(200).json({ user });
  } catch (error) {
    console.error("Error getting current user:", error);
    return res.status(500).json({ message: "Erro ao buscar usuário." });
  }
};
