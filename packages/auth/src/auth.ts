import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { prisma } from "@stratum-index/prisma/server";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { admin } from "better-auth/plugins/admin";
import "dotenv/config";
import { stripe } from "@better-auth/stripe"
import Stripe from "stripe"

const stripeClient = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: "2026-02-25.clover",
})

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    emailAndPassword: {
        enabled: true,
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
                        name: process.env.STRIPE_SUBSCRIPTION_ONE_NAME!, // the name of the plan, it'll be automatically lower cased when stored in the database
                        priceId: process.env.STRIPE_SUBSCRIPTION_ONE_PRICE_ID!, // the price ID from stripe
                        annualDiscountPriceId: process.env.STRIPE_SUBSCRIPTION_ONE_PRICE_ID_ANNUAL!, // (optional) the price ID for annual billing with a discount
                    }
                ]
            }
        })
    ]
});