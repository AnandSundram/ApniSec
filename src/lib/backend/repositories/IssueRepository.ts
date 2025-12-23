import { prisma } from '@/lib/prisma'; // Ensure this matches your actual file name in src/lib/ // Adjust path if your client is in '@/lib/prisma'

export class IssueRepository {
  async findById(id: string) {
    return prisma.issue.findUnique({
      where: { id },
    });
  }

  async findByUserId(userId: string, type?: string) {
    return prisma.issue.findMany({
      where: {
        userId,
        ...(type && { type }),
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(data: any) {
    return prisma.issue.create({
      data,
    });
  }

  async update(id: string, userId: string, data: any) {
    return prisma.issue.update({
      where: { id, userId },
      data,
    });
  }

  async delete(id: string, userId: string) {
    return prisma.issue.delete({
      where: { id, userId },
    });
  }
}