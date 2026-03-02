import { existsSync } from "node:fs";
import { resolve } from "node:path";

import { config as loadDotenv } from "dotenv";
import Stripe from "stripe";
import { stripe } from "@better-auth/stripe";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { admin } from "better-auth/plugins/admin";

import { prisma } from "@stratum-index/prisma/server";

import {
  sendResetPasswordAuthEmail,
  sendVerificationAuthEmail,
  validateAuthEmailTransportConfig,
} from "./email/sendAuthEmail";

const dotenvCandidates = [
  resolve(process.cwd(), ".env"),
  resolve(process.cwd(), "../../.env"),
];

for (const dotenvPath of dotenvCandidates) {
  if (!existsSync(dotenvPath)) {
    continue;
  }

  loadDotenv({ path: dotenvPath });
  break;
}

validateAuthEmailTransportConfig();

const stripeClient = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-02-25.clover",
});

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    sendResetPassword: async ({ user, token }) => {
      const appBaseUrl = process.env.BETTER_AUTH_URL ?? "http://localhost:3000";
      const resetUrl = new URL("/reset-password", appBaseUrl);
      resetUrl.searchParams.set("token", token);

      await sendResetPasswordAuthEmail({
        email: user.email,
        name: user.name,
        token,
        url: resetUrl.toString(),
      });
    },
  },
  emailVerification: {
    sendOnSignUp: true,
    sendOnSignIn: true,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, token, url }) => {
      await sendVerificationAuthEmail({
        email: user.email,
        name: user.name,
        token,
        url,
      });
    },
  },
  plugins: [
    admin(),
    nextCookies(),
    stripe({
      stripeClient,
      stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET!,
      createCustomerOnSignUp: true,
      subscription: {
        enabled: true,
        plans: [
          {
            name: process.env.STRIPE_SUBSCRIPTION_ONE_NAME!,
            priceId: process.env.STRIPE_SUBSCRIPTION_ONE_PRICE_ID!,
            annualDiscountPriceId: process.env.STRIPE_SUBSCRIPTION_ONE_PRICE_ID_ANNUAL!,
          },
        ],
      },
    }),
  ],
});
