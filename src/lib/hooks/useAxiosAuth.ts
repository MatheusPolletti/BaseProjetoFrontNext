'use client'

import { useSession } from "next-auth/react";
import { useEffect } from "react";
import { axiosAuth } from "../axios";
import useRefreshToken from "./useRefreshToken";

const useAxiosAuth = async () => {
    const session = useSession();
    const refreshToken = useRefreshToken();

    useEffect(() => {
        if (!session.data?.user) {
            return;
        };

        const requestIntercept = axiosAuth.interceptors.request.use((config) => {
            if (!config.headers.Authorization) {
                config.headers.Authorization = `Bearer ${session.data?.user.acessToken}`;
            };
            return config;
        },
            (error) => {
                return Promise.reject(error);
            });

        const responseIntercept = axiosAuth.interceptors.response.use(
            (response) => {
                return response;
            },
            async (error) => {
                const previousRequest = error.config;
                if (error.response.status === 401 && !previousRequest.sent) {
                    previousRequest.sent = true;
                    await refreshToken();
                    previousRequest.headers.Authorization = `Bearer ${session.data?.user.acessToken}`;
                    return axiosAuth(previousRequest);
                };
                return Promise.reject(error);
            },
        );

        return () => {
            axiosAuth.interceptors.request.eject(requestIntercept);
            axiosAuth.interceptors.response.eject(responseIntercept);
        }
    }, [session, refreshToken]);

    return axiosAuth;
};

export default useAxiosAuth;