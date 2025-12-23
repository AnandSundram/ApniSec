import { RateLimiter } from '@/lib/backend/core/RateLimiter';

import { NextResponse } from 'next/server';
import { AuthService } from '@/lib/backend/services/AuthService';
import { UserRepository } from '@/lib/backend/repositories/UserRepository';
import bcrypt from 'bcrypt';

const authService = new AuthService();
const userRepository = new UserRepository();

class LoginHandler {
  async handle(req: Request) {
    try {
      const { email, password } = await req.json();

      // 1. Requirement: Data Access via Repository
      const user = await userRepository.findByEmail(email);
      if (!user) {
        return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
      }

      // 2. Requirement: Password hashing using bcrypt
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
      }

      // 3. Requirement: Custom JWT-based authentication
      const token = await authService.generateToken({ 
        userId: user.id, 
        email: user.email 
      });

      // 4. Secure Response Formatting
      const response = NextResponse.json(
        { message: "Login successful", user: { name: user.name, email: user.email } },
        { status: 200 }
      );

      // Set JWT in a secure HTTP-only cookie for Middleware protection
      response.cookies.set('auth_token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7200, // 2 hours
      });

      return response;
    } catch (error) {
      return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
  }
}

const handler = new LoginHandler();
export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';
  const limiter = RateLimiter.getInstance();
  const rateLimitStatus = limiter.check(ip);

  if (!rateLimitStatus.allowed) {
    return NextResponse.json(
      { error: "Too many requests" },
      {
        status: 429,
        headers: {
          'X-RateLimit-Limit': '100',
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': rateLimitStatus.reset.toString()
        }
      }
    );
  }

  return handler.handle(req);
}
