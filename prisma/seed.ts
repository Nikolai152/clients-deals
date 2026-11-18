import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { compare, hash } from "bcryptjs";
import { PrismaClient } from "../generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not set");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

async function main() {
  const email = "nikolas@mail.ru";
  const password = "Client!HiNikolay55";

  if ([...password].length < 10 || Buffer.byteLength(password, "utf8") > 72) {
    throw new Error(
      "Test password must contain at least 10 characters and at most 72 UTF-8 bytes",
    );
  }

  const passwordHash = await hash(password, 12);

  const user = await prisma.user.upsert({
    where: { email },
    update: {
      passwordHash,
    },
    create: {
      email,
      passwordHash,
    },
  });

  const passwordMatches = await compare(password, user.passwordHash);

  console.log("Test user:", { id: user.id, email: user.email });
  console.log("Test password matches stored hash:", passwordMatches);
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
  