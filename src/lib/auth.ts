import { ErrorType } from "@/types/error-type";
import { LoginFormSchema, SignupFormSchema } from "@/types/form-schema";
import axios from "axios";
import { signIn } from "next-auth/react";
import z from "zod";
import { BACKEND_URL } from "./constants";

export async function singIn(email: string | null, password: string | null) {
    try {
        const error: ErrorType = { status: false };

        const validatedFields = LoginFormSchema.safeParse({
            email: email,
            password: password,
        });

        if (!validatedFields.success) {
            const tree = z.treeifyError(validatedFields.error);

            if (tree.properties?.email?.errors) {
                error.email = tree.properties?.email?.errors;
            };
            if (tree.properties?.password?.errors) {
                error.password = tree.properties?.password?.errors;
            };

            if (!error.email && !error.password) {
                error.status = false;
                error.error = "Erro de validação desconhecido.";
            };

            return error;
        }

        const result = await signIn("credentials", {
            email,
            password,
            redirect: false,
        });

        if (result?.ok) {
            error.status = true;
        }
        else {
            error.status = false;
            error.error = "Erro ao logar.";
        };

        return error;
    }
    catch (error) {
        return { status: false, error: "Erro desconhecido ao logar." };
    };
};

export async function signUp(name: string | null, email: string | null, password: string | null) {
    try {
        const error: ErrorType = { status: false };

        const validatedFields = SignupFormSchema.safeParse({
            name: name,
            email: email,
            password: password,
        });

        if (!validatedFields.success) {
            const tree = z.treeifyError(validatedFields.error);

            if (tree.properties?.name?.errors) {
                error.name = tree.properties?.name?.errors;
            };
            if (tree.properties?.email?.errors) {
                error.email = tree.properties?.email?.errors;
            };
            if (tree.properties?.password?.errors) {
                error.password = tree.properties?.password?.errors;
            };

            if (!error.name && !error.email && !error.password) {
                error.status = false;
                error.error = "Erro de validação desconhecido.";
            };

            return error;
        };

        const userCreated = await axios.post(`${BACKEND_URL}/auth/signup`, {
            name: name,
            email: email,
            password: password,
        },
            {
                headers: {
                    "Content-Type": "application/json",
                },
            });

        if (userCreated.status === 201 && userCreated.statusText === "Created") {
            const result = await signIn("credentials", {
                email,
                password,
                redirect: false,
            });

            if (result?.status) {
                error.status = true;
            }
            else {
                error.status = false;
                error.error = "Erro ao logar.";
            };

            return error;
        }
        else {
            return { status: false, error: "Erro ao cadastrar usuário." };
        };
    }
    catch (error) {
        return { status: false, error: "Erro desconhecido ao logar." };
    };
};