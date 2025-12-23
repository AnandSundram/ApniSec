import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { IssueService } from '@/lib/backend/services/IssueService';
import { AuthService } from '@/lib/backend/services/AuthService';
import { RateLimiter } from '@/lib/backend/core/RateLimiter';

const issueService = new IssueService();
const authService = new AuthService();

export async function GET(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';
  const limiter = RateLimiter.getInstance();
  const rateLimitStatus = limiter.check(ip);

  if (!rateLimitStatus.allowed) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get('type') || undefined;

    const cookieStore = await cookies();
    const token = cookieStore.get('auth_token')?.value;
    const decoded = await authService.verifyToken(token || '');

    if (!decoded) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const issues = await issueService.listUserIssues(decoded.userId as string, type);
    return NextResponse.json(issues, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch issues" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';
  const limiter = RateLimiter.getInstance();
  const rateLimitStatus = limiter.check(ip);

  if (!rateLimitStatus.allowed) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  try {
    const body = await req.json();
    const cookieStore = await cookies();
    const token = cookieStore.get('auth_token')?.value;
    const decoded = await authService.verifyToken(token || '');

    if (!decoded) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const newIssue = await issueService.createNewIssue(decoded.userId as string, decoded.email as string, body);
    return NextResponse.json(newIssue, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}