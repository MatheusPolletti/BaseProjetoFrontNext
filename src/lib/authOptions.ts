import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { BACKEND_URL } from "@/lib/constants";
import axios from "axios";

export const authOptions: AuthOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "E-mail", type: "email" },
                password: { label: "Senha", type: "password" },
            },
            async authorize(credentials) {
                try {
                    const response = await axios.post(`${BACKEND_URL}/auth/signin`, {
                        email: credentials?.email,
                        password: credentials?.password,
                    },
                        {
                            headers: {
                                "Content-Type": "application/json",
                            },
                        });

                    if (response.status === 201 && response.data.id && response.data.name) {
                        return {
                            id: response.data.id,
                            name: response.data.name,
                            email: response.data.email,
                            role: response.data.role,
                            acessToken: response.data.accessToken,
                            refreshToken: response.data.refreshToken,
                        };
                    };

                    return null;
                }
                catch (error) {
                    return null;
                };
            },
        })
    ],

    callbacks: {
        async jwt({ token, user }) {

            if (user) {
                token.id = user.id,
                    token.name = user.name,
                    token.email = user.email,
                    token.role = user.role,
                    token.acessToken = user.acessToken,
                    token.refreshToken = user.refreshToken
            };

            return token;
        },

        async session({ session, token }) {
            session.user = token as any;

            return session;
        },
    },
};