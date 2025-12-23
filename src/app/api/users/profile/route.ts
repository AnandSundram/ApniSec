import { NextResponse } from 'next/server';
import { UserService } from '@/lib/backend/services/UserService';
import { AuthService } from '@/lib/backend/services/AuthService';

const userService = new UserService();
const authService = new AuthService();

class ProfileHandler {
  async handleGet(req: Request) {
    try {
      // 1. Verify Authentication (Requirement #1)
      const token = req.headers.get('cookie')?.split('auth_token=')[1];
      const decoded = await authService.verifyToken(token || '');
      if (!decoded) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

      // 2. Use Service to get data
      const profile = await userService.getUserProfile(decoded.userId as string);
      return NextResponse.json(profile, { status: 200 });
    } catch (error: any) {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }
  }
}

const handler = new ProfileHandler();
export async function GET(req: Request) {
  return handler.handleGet(req);
}
