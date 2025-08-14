"use server"

import { authFetch } from "./authFetch";
import { BACKEND_URL } from "./constants";

const getProfile = async () => {
    /*const session = await getSession();
    console.log(`${BACKEND_URL}/auth/protected`)
    const response = await fetch(`${BACKEND_URL}/auth/protected`, {
        headers: {
            authorization: `Bearer ${session?.accessToken}`
        },
    });*/
    const response = await authFetch(`${BACKEND_URL}/auth/protected`);

    const result = await response.json();
    return result;
};

export default getProfile;