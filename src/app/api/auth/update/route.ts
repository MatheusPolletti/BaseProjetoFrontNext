import { updateTokens } from "@/lib/session";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
    const body = await req.json();
    const { accessToken, refreshToken } = body;
    if (!accessToken || !refreshToken)
        return new Response("Tokens não enviados", { status: 401 });

    await updateTokens({ accessToken, refreshToken });

    return new Response("Ok", { status: 200 });
};