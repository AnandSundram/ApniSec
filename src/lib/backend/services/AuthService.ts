import crypto from "crypto";
import bcrypt from "bcrypt";

const SECRET = process.env.JWT_SECRET || "dev-secret";

type TokenPayload = {
  userId: string;
  email: string;
  [key: string]: unknown;
};

export class AuthService {
  async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 10);
  }

  async generateToken(payload: TokenPayload): Promise<string> {
    const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString(
      "base64url"
    );
    const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
    const signature = crypto
      .createHmac("sha256", SECRET)
      .update(`${header}.${body}`)
      .digest("base64url");
    return `${header}.${body}.${signature}`;
  }

  async verifyToken(token: string): Promise<TokenPayload | null> {
    if (!token) return null;
    const [header, body, signature] = token.split(".");
    if (!header || !body || !signature) return null;
    const expected = crypto
      .createHmac("sha256", SECRET)
      .update(`${header}.${body}`)
      .digest("base64url");
    if (expected !== signature) return null;
    try {
      return JSON.parse(Buffer.from(body, "base64url").toString()) as TokenPayload;
    } catch {
      return null;
    }
  }
}






