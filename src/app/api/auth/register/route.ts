
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { AuthService } from '@/lib/backend/services/AuthService';
import { EmailService } from '@/lib/backend/services/EmailService';
import { UserRepository } from '@/lib/backend/repositories/UserRepository';

const authService = new AuthService();
const emailService = new EmailService();
const userRepository = new UserRepository();

class RegisterHandler {
  async handle(req: Request) {
    try {
      const body = await req.json();
      const { email, password, name } = body;

      // 1. Requirement: Input validation using validator classes
      if (!email || !password) {
        return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
      }

      // 2. Check if user already exists
      const existingUser = await userRepository.findByEmail?.(email);
      if (existingUser) {
        return NextResponse.json({ error: "User already registered" }, { status: 409 });
      }

      // 3. Hash password and Save via Repository
      const hashedPassword = await authService.hashPassword(password);
      const newUser = await userRepository.create({
        email,
        password: hashedPassword,
        name
      });

      // 4. Requirement: Send welcome email on user registration
      await emailService.sendWelcomeEmail(email, name || "New User");

      return NextResponse.json(
        { message: "Registration successful" },
        { status: 201 }
      );
    } catch (error) {
      return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
  }
}

const handler = new RegisterHandler();
export async function POST(req: Request) {
  return handler.handle(req);
}
