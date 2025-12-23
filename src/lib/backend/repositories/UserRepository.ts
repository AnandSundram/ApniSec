import { prisma } from '@/lib/prisma';

export type UserRecord = {
  id: string;
  email: string;
  password: string;
  name?: string | null;
};

export class UserRepository {
  async findByEmail(email: string): Promise<UserRecord | null> {
    return prisma.user.findUnique({
      where: { email },
    });
  }

  async findById(id: string): Promise<UserRecord | null> {
    return prisma.user.findUnique({
      where: { id },
    });
  }

  async create(data: { email: string; password: string; name?: string }): Promise<UserRecord> {
    return prisma.user.create({
      data,
    });
  }
}
