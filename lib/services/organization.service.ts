import "server-only";
import prisma from "@/lib/prisma";
import { Role } from "@prisma/client";

export async function upsertOrganization(data: { id: string; name: string; slug: string | null }) {
  return prisma.organization.upsert({
    where: { id: data.id },
    create: {
      id: data.id,
      name: data.name,
      slug: data.slug,
    },
    update: {
      name: data.name,
      slug: data.slug,
    },
  });
}

export async function deleteOrganization(id: string) {
  return prisma.organization.delete({
    where: { id },
  });
}

export async function upsertOrganizationMember(data: {
  organizationId: string;
  userId: string;
  role: string;
}) {
  // Map Clerk roles (org:admin, org:member) to Prisma Role enum
  const prismaRole = data.role === "org:admin" ? Role.ADMIN : Role.MEMBER;

  // We need to upsert by the unique constraint
  return prisma.organizationMember.upsert({
    where: {
      organizationId_userId: {
        organizationId: data.organizationId,
        userId: data.userId,
      },
    },
    create: {
      organizationId: data.organizationId,
      userId: data.userId,
      role: prismaRole,
    },
    update: {
      role: prismaRole,
    },
  });
}

export async function deleteOrganizationMember(organizationId: string, userId: string) {
  return prisma.organizationMember.delete({
    where: {
      organizationId_userId: {
        organizationId,
        userId,
      },
    },
  });
}
