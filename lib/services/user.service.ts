import "server-only";
import prisma from "@/lib/prisma";

export async function upsertUser(data: {
    id: string;
    email: string;
}) {
    return prisma.user.upsert({
        where: { id: data.id },
        create: {
            id: data.id,
            email: data.email,
        },
        update: {
            email: data.email,
        },
    });
}
