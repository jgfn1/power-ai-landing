import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "power-ai-secret-key";
const JWT_EXPIRES_IN = "7d"; // 7 days

// Define the types
interface UserDocument {
  _id: {
    toString: () => string;
  };
  email: string;
  role: string;
}

interface TokenPayload {
  id: string;
  email: string;
  role: string;
}

export const generateToken = (user: UserDocument) => {
  const payload = {
    id: user._id.toString(),
    email: user.email,
    role: user.role,
  };
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
};

export const verifyToken = (token: string): TokenPayload | null => {
  try {
    console.log("JWT_SECRET is set:", !!JWT_SECRET);
    const decoded = jwt.verify(token, JWT_SECRET) as TokenPayload;
    console.log("Token verified successfully");
    return decoded;
  } catch (error: any) {
    console.error("Token verification failed:", error.message);
    return null;
  }
};
