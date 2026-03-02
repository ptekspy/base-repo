import { auth } from "@stratum-index/auth";
import { prisma } from "@stratum-index/prisma/server";

const isUserAlreadyExistsError = (error: unknown): boolean => {
  if (!(error instanceof Error)) {
    return false;
  }

  const message = error.message.toLowerCase();
  return message.includes("already exists") || message.includes("already in use");
};

export const GET = async () => {
  if (process.env.ALLOW_ADMIN_CREATION !== "true") {
    return new Response("Admin creation is disabled", { status: 403 });
  }

  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME;

  if (!email || !password || !name) {
    return new Response("Admin credentials not set", { status: 500 });
  }

  try {
    await auth.api.createUser({
      body: {
        email,
        password,
        name,
        role: "admin",
      },
    });
  } catch (error) {
    if (!isUserAlreadyExistsError(error)) {
      throw error;
    }
  }

  await prisma.user.updateMany({
    where: { email },
    data: {
      role: "admin",
      emailVerified: true,
      name,
    },
  });

  return new Response(`Admin user ${email} is available`, { status: 200 });
};
