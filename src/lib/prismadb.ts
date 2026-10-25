import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = global as unknown as { prisma: PrismaClient };

const createPrismaClient = () => {
	// Prisma 7 talks to Postgres through the `pg` driver adapter (no Rust engine).
	// The old `?pgbouncer=true` hint was engine-specific and is not needed with
	// the Neon pooler over `pg`. `connect_timeout=10` maps to the pool option.
	const adapter = new PrismaPg({
		connectionString: process.env.DATABASE_URL,
		connectionTimeoutMillis: 10_000,
	});
	return new PrismaClient({ adapter });
};

export const prisma = globalForPrisma.prisma || createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
