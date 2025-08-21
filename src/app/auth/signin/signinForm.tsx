"use client"

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from "@/components/ui/label"
import { Eye, EyeOff } from 'lucide-react';
import Link from "next/link";
import { ErrorType } from '@/types/error-type';
import SubmitButton from '@/components/ui/submitButton';
import { singIn } from '@/lib/auth';
import { useRouter } from 'next/navigation';

const SigninForm = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState<ErrorType>({ status: false });
    const [isLogingIn, setIsLogingIn] = useState(false);
    const router = useRouter();

    const hangleTogglePassword = () => {
        setShowPassword(!showPassword);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLogingIn(true);

        try {
            setError({ status: false });

            const form = e.currentTarget as HTMLFormElement;
            const formData = new FormData(form);

            const response = await singIn(formData.get("email") as string, formData.get("password") as string);

            if (response?.status) {
                router.push("/");
            }
            else {
                setError(response);
            };
        }
        catch (error) {
            setError({ error: "Erro ao logar." });
        }
        finally {
            setIsLogingIn(false);
        };
    };

    return (
        <form className='flex flex-col gap-3' onSubmit={handleSubmit}>

            {error?.error && (
                <p className='flex justify-center text-base text-red-500'>
                    {error.error}
                </p>
            )}

            <div className='flex flex-col gap-2'>
                <Label htmlFor='email'>E-mail</Label>
                <Input
                    className={`${error.email && 'border-red-500'}`}
                    id='email'
                    type='email'
                    placeholder='example@email.com'
                    name='email'
                />
            </div>
            {error?.email && (
                <ul>
                    {error.email.map((nome, index) => (
                        <li key={index} className='flex justify-center text-base text-red-500'>
                            {nome}
                        </li>
                    ))}
                </ul>
            )}

            <div className='flex flex-col gap-2'>
                <Label htmlFor='password' >
                    Senha
                </Label>
                <div className='relative'>
                    <Input
                        id='password'
                        type={`${showPassword ? "text" : "password"}`}
                        className={`flex-1 pr-10 ${error.password && 'border-red-500'}`}
                        placeholder='********'
                        name='password'
                    />

                    <button
                        type='button'
                        onClick={hangleTogglePassword}
                        className='absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground cursor-pointer'
                        tabIndex={-1}>

                        {showPassword ? <Eye /> : <EyeOff />}
                    </button>
                </div>
            </div>
            {error?.password && (
                <ul>
                    {error.password.map((nome, index) => (
                        <li key={index} className='flex justify-center text-base text-red-500'>
                            {nome}
                        </li>
                    ))}
                </ul>
            )}

            <Link className='underline text-sm' href="#">
                Esqueceu a sua senha?
            </Link>

            <SubmitButton isPending={isLogingIn}>
                Logar
            </SubmitButton>

            <div className='flex justify-between'>
                <p>
                    Não tem uma conta?
                </p>
                <Link className='underline' href={"/auth/signup"}>
                    Criar
                </Link>
            </div>
        </form>
    );
};

export default SigninForm;