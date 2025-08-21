import z from "zod";

export const SignupFormSchema = z.object({
    name: z.string()
        .min(2, {
            message: "O nome precisa ter pelo menos 2 caracteres",
        })
        .max(100, {
            message: "O nome não pode ter mais qu 100 caracteres",
        })
        .regex(/^[^0-9]+$/, {
            message: "O nome não pode conter números."
        })
        .trim(),
    email: z.email({
        message: "Por favor, insira um endereço de e-mail válido."
    })
        .trim(),
    password: z.string()
        .min(8, {
            message: "Precisa ter pelo menos 8 caracteres."
        })
        .regex(/[a-zA-Z]/, {
            message: "Precisa ter pelo menos uma letra.",
        })
        .regex(/[0-9]/, {
            message: "Precisa ter pelo menos um número.",
        })
        .regex(/[^a-zA-Z0-9]/, {
            message: "Precisa ter pelo menos um caracter especial.",
        })
        .trim(),
});

export const LoginFormSchema = z.object({
    email: z.email({
        message: "Por favor, coloque um endereço de e-mail válido."
    }),
    password: z.string()
        .min(1, {
            message: "A senha não pode ser vazia."
        }),
});