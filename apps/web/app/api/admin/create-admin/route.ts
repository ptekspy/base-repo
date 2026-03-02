import { auth } from "@stratum-index/auth";
import type { NextRequest } from "next/server";


export const GET = async (req: NextRequest) => {
    if (process.env.ALLOW_ADMIN_CREATION !== "true") {
        return new Response("Admin creation is disabled", { status: 403 });
    }

    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;
    const name = process.env.ADMIN_NAME

    if (!email || !password || !name) {
        return new Response("Admin credentials not set", { status: 500 });
    }

    const existingUser = await auth.api.listUsers({
        query: {
            filterField: "email",
            filterValue: email,
        },
        headers: req.headers,
    });

    if (existingUser) {
        return new Response("Admin user already exists", { status: 200 });
    }

    const user = await auth.api.createUser({
        body: {
            email: email, // required
            password: password, // required
            name: name, // required
            role: "admin",
        },
    });

    if (!user) {
        return new Response("Failed to create admin user", { status: 500 });
    }

    return new Response(`Admin user ${email} created successfully`, { status: 201 });

}