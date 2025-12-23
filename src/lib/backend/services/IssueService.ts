import { IssueRepository } from '@/lib/backend/repositories/IssueRepository';

export class IssueService {
  private repository = new IssueRepository();

  // Match the Handler's call in /api/issues/route.ts
  async listUserIssues(userId: string, type?: string) {
    return this.repository.findByUserId(userId, type);
  }

  // Match the Handler's call in /api/issues/route.ts
  async createNewIssue(userId: string, email: string, data: any) {
    // Basic validation before passing to repository
    if (!data.type || !data.title || !data.description) {
      throw new Error("Missing required fields: type, title, or description");
    }
    
    return this.repository.create({
      userId,
      ...data,
    });
  }

  // Match the Handler's call in /api/issues/[id]/route.ts
  async updateIssue(id: string, userId: string, data: any) {
    return this.repository.update(id, userId, data);
  }

  // FIX: Renamed from deleteIssue to removeIssue to match your route.ts call
  async removeIssue(id: string, userId: string) {
    return this.repository.delete(id, userId);
  }
}