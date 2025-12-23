import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { IssueService } from '@/lib/backend/services/IssueService';
import { AuthService } from '@/lib/backend/services/AuthService';
import { RateLimiter } from '@/lib/backend/core/RateLimiter';

export const dynamic = 'force-dynamic';

const issueService = new IssueService();
const authService = new AuthService();

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PUT(req: NextRequest, context: RouteContext) {
  const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';
  const limiter = RateLimiter.getInstance();
  const rateLimitStatus = limiter.check(ip);
  
  if (!rateLimitStatus.allowed) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  try {
    const { id } = await context.params;
    const cookieStore = await cookies();
    const token = cookieStore.get('auth_token')?.value;
    const decoded = await authService.verifyToken(token || '');

    if (!decoded) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const updatedIssue = await issueService.updateIssue(id, decoded.userId as string, body);
    
    return NextResponse.json(updatedIssue, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const cookieStore = await cookies();
    const token = cookieStore.get('auth_token')?.value;
    const decoded = await authService.verifyToken(token || '');

    if (!decoded) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await issueService.removeIssue(id, decoded.userId as string);
    return NextResponse.json({ message: "Issue deleted successfully" }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}