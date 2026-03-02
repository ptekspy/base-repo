import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@stratum-index/prisma/server";

const isAuthorized = (request: NextRequest): boolean => {
  const configuredKey = process.env.E2E_AUTH_MAILBOX_KEY;
  const requestKey = request.headers.get("x-e2e-auth-mailbox-key");

  if (!configuredKey || !requestKey) {
    return false;
  }

  return configuredKey === requestKey;
};

const normalizeEmails = (emails: readonly string[]): string[] => {
  const normalized = new Set<string>();

  for (const email of emails) {
    const nextEmail = email.trim().toLowerCase();

    if (!nextEmail.endsWith("@example.test")) {
      continue;
    }

    normalized.add(nextEmail);
  }

  return [...normalized];
};

const readEmailsPayload = async (request: NextRequest): Promise<string[] | null> => {
  try {
    const payload = (await request.json()) as { emails?: unknown };
    if (!Array.isArray(payload.emails)) {
      return null;
    }

    return payload.emails.filter((value): value is string => typeof value === "string");
  } catch {
    return null;
  }
};

export const POST = async (request: NextRequest) => {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payloadEmails = await readEmailsPayload(request);
  if (!payloadEmails) {
    return NextResponse.json(
      { error: "Invalid payload. Expected { emails: string[] }." },
      { status: 400 },
    );
  }

  const emails = normalizeEmails(payloadEmails);
  if (emails.length === 0) {
    return NextResponse.json({
      status: true,
      deleted: {
        users: 0,
        verifications: 0,
        subscriptions: 0,
      },
    });
  }

  const users = await prisma.user.findMany({
    where: { email: { in: emails } },
    select: {
      id: true,
      stripeCustomerId: true,
    },
  });

  const userIds = users.map((user) => user.id);
  const stripeCustomerIds = users
    .map((user) => user.stripeCustomerId)
    .filter((value): value is string => Boolean(value));

  let deletedSubscriptions = 0;
  if (userIds.length > 0 || stripeCustomerIds.length > 0) {
    const subscriptionDeleteResult = await prisma.subscription.deleteMany({
      where: {
        OR: [
          ...(userIds.length > 0 ? [{ referenceId: { in: userIds } }] : []),
          ...(stripeCustomerIds.length > 0 ? [{ stripeCustomerId: { in: stripeCustomerIds } }] : []),
        ],
      },
    });

    deletedSubscriptions = subscriptionDeleteResult.count;
  }

  const verificationDeleteResult = await prisma.verification.deleteMany({
    where: { identifier: { in: emails } },
  });

  const userDeleteResult = await prisma.user.deleteMany({
    where: { email: { in: emails } },
  });

  return NextResponse.json({
    status: true,
    deleted: {
      users: userDeleteResult.count,
      verifications: verificationDeleteResult.count,
      subscriptions: deletedSubscriptions,
    },
  });
};
