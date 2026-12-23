import jwt, { type JwtPayload } from "jsonwebtoken";

type VerifyTokenResult =
  | {
      success: true;
      data: string | JwtPayload;
    }
  | {
      success: false;
      message: string;
    };

const verifyToken = (token: string, secret: string): VerifyTokenResult => {
  try {
    const decoded = jwt.verify(token, secret);

    return {
      success: true,
      data: decoded,
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Invalid token",
    };
  }
};

const decodedToken = (token: string): JwtPayload | null => {
  const decoded = jwt.decode(token);

  if (!decoded || typeof decoded === "string") {
    return null;
  }

  return decoded;
};

export const jwtUtils = {
  verifyToken,
  decodedToken,
};
