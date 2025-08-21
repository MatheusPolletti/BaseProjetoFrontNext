'use client'

import { signOut, useSession } from "next-auth/react";
import axios from "../axios";

const useRefreshToken = () => {
    const session = useSession();

    const refreshToken = async () => {
        const res = await axios.post("/auth/refresh", {
            refresh: session.data?.user.refreshToken,
        });

        if (session.data) {
            session.data.user.acessToken = res.data.accessToken;
            session.data.user.refreshToken = res.data.refreshToken;
        }
        else {
            signOut({ redirect: true });
        };
    };

    return refreshToken;
};

export default useRefreshToken;