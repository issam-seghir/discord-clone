import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
	schema: "prisma/schema.prisma",
	migrations: {
		path: "prisma/migrations",
		// Run explicitly with `pnpm exec prisma db seed` (Prisma 7 no longer seeds
		// implicitly from `migrate dev`/`migrate reset`). Node >= 22.18 / 24 strips
		// TypeScript types natively, so no ts-node/tsx is needed.
		seed: "node prisma/seed.ts",
	},
	datasource: {
		url: env("DATABASE_URL"),
	},
});
