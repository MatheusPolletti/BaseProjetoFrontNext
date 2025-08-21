import { withAuth } from "next-auth/middleware";

export const config = {
    matcher: [
        "/profile",
        "/dashboard",
        "/",
    ],
};

export default withAuth({
    pages: {
        signIn: "/auth/signin",
    },
});