import { createAuthClient } from "better-auth/react" // make sure to import from better-auth/react
import { stripeClient } from "@better-auth/stripe/client"
import { adminClient } from "better-auth/client/plugins"

export const { signIn, signUp, useSession, signOut, subscription, admin } =  createAuthClient({
    //you can pass client configuration here
    plugins: [
        stripeClient({
            subscription: true
        }),
        adminClient() 
    ]
})