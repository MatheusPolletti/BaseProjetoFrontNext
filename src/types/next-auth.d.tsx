import { Role } from "./role";

declare module "next-auth" {
    interface Session {
        user: {
            id: number,
            name: string,
            role: Role,
            acessToken: string,
            refreshToken: string,
        },
    }

    interface User {
        id: number,
        name: string,
        email: string,
        role: Role,
        acessToken: string,
        refreshToken: string,
    }
};