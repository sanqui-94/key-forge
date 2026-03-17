"use server";

import prisma from "@/lib/prisma";
import { auth, currentUser, clerkClient } from "@clerk/nextjs/server";
import { Scope, UsageLog, Prisma } from "@/generated/prisma/client";
import { randomBytes, createHash } from "crypto";
import { upsertUser } from "@/lib/services/user.service";
import { upsertOrganization } from "@/lib/services/organization.service";

export async function getApiKeys() {
  const { userId, orgId, orgRole } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  // Fallback: Ensure user exists in Prisma (in case webhooks didn't fire locally)
  const clerkUser = await currentUser();
  if (clerkUser) {
    const primaryEmail = clerkUser.emailAddresses.find(
      (email) => email.id === clerkUser.primaryEmailAddressId
    );
    if (primaryEmail) {
      await upsertUser({
        id: clerkUser.id,
        email: primaryEmail.emailAddress,
      });
    }
  }
  
  // Fallback: Ensure organization exists in Prisma
  if (orgId) {
    const org = await prisma.organization.findUnique({ where: { id: orgId } });
    if (!org) {
      const client = await clerkClient();
      const clerkOrg = await client.organizations.getOrganization({ organizationId: orgId });
      if (clerkOrg) {
        await upsertOrganization({
          id: clerkOrg.id,
          name: clerkOrg.name,
          slug: clerkOrg.slug,
        });
      }
    }
  }

  const whereClause: Prisma.ApiKeyWhereInput = orgId
    ? orgRole === "org:admin"
      ? { organizationId: orgId }
      : { organizationId: orgId, userId }
    : { userId, organizationId: null };

  const keys = await prisma.apiKey.findMany({
    where: whereClause,
    orderBy: {
      createdAt: "desc",
    },
    select: {
      id: true,
      name: true,
      keyPrefix: true,
      scopes: true,
      expiresAt: true,
      lastUsedAt: true,
      revokedAt: true,
      createdAt: true,
    },
  });

  return keys;
}

export async function createApiKey(data: { name: string; scopes?: Scope[] }) {
  const { userId, orgId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  // Ensure User is definitively in Prisma DB before appending ApiKey (Resolves P2003 FK Violation)
  const clerkUser = await currentUser();
  if (clerkUser) {
    const primaryEmail = clerkUser.emailAddresses.find(
      (email) => email.id === clerkUser.primaryEmailAddressId
    );
    if (primaryEmail) {
      await upsertUser({
        id: clerkUser.id,
        email: primaryEmail.emailAddress,
      });
    }
  }

  // Fallback: Ensure organization exists in Prisma (Resolves P2003 FK Violation)
  if (orgId) {
    const org = await prisma.organization.findUnique({ where: { id: orgId } });
    if (!org) {
      const client = await clerkClient();
      const clerkOrg = await client.organizations.getOrganization({ organizationId: orgId });
      if (clerkOrg) {
        await upsertOrganization({
          id: clerkOrg.id,
          name: clerkOrg.name,
          slug: clerkOrg.slug,
        });
      }
    }
  }

  // Generate secure random key
  const randomSuffix = randomBytes(32).toString("hex");
  const fullKey = `kf_${randomSuffix}`; // Our agreed prefix
  
  // Create SHA-256 hash for storage
  const hash = createHash("sha256").update(fullKey).digest("hex");
  
  // Extract a prefix to show in the UI (e.g., kf_a1b2...)
  const displayPrefix = `kf_${randomSuffix.substring(0, 4)}...`;

  // generate unique id for the key (since schema uses String @id)
  const id = `key_${randomBytes(16).toString("hex")}`;

  const key = await prisma.apiKey.create({
    data: {
      id,
      name: data.name,
      keyHash: hash,
      keyPrefix: displayPrefix,
      scopes: data.scopes || ["READ"], // Default scope
      userId,
      organizationId: orgId || null,
    },
  });

  // Only time we ever return the raw fullKey
  return {
    key: {
      id: key.id,
      name: key.name,
      createdAt: key.createdAt,
    },
    rawKey: fullKey,
  };
}

export async function revokeApiKey(keyId: string) {
  const { userId, orgId, orgRole } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  const whereClause: Prisma.ApiKeyWhereUniqueInput = orgId
    ? orgRole === "org:admin"
      ? { id: keyId, organizationId: orgId }
      : { id: keyId, organizationId: orgId, userId }
    : { id: keyId, userId, organizationId: null };

  // Ensure the key exists and belongs to the user/org
  const key = await prisma.apiKey.findUnique({
    where: whereClause,
  });

  if (!key) {
    throw new Error("Key not found or unauthorized");
  }

  // Revoke by setting revokedAt to current time
  await prisma.apiKey.update({
    where: {
      id: keyId,
    },
    data: {
      revokedAt: new Date(),
    },
  });

  return { success: true };
}

export async function getApiKeyDetails(keyId: string) {
  const { userId, orgId, orgRole } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  const whereClause: Prisma.ApiKeyWhereUniqueInput = orgId
    ? orgRole === "org:admin"
      ? { id: keyId, organizationId: orgId }
      : { id: keyId, organizationId: orgId, userId }
    : { id: keyId, userId, organizationId: null };

  const key = await prisma.apiKey.findUnique({
    where: whereClause,
    include: {
      UsageLog: {
        orderBy: {
          createdAt: "desc",
        },
        take: 50, // Recent 50 logs
      },
    },
  });

  if (!key) {
    throw new Error("Key not found");
  }

  // Sanitize to not return hash
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { keyHash, ...safeKeyData } = key;
  return safeKeyData as typeof safeKeyData & { UsageLog: UsageLog[] };
}
