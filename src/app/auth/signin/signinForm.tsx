"use client"

import React, { useActionState, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@radix-ui/react-label';
import { Eye, EyeOff } from 'lucide-react';
import Link from "next/link";
import SubmitButton from '@/components/ui/submitButton';
import { signIn } from '@/lib/auth';

const SigninForm = () => {
    const [showPassword, setShowPassword] = useState(false);
    const hangleTogglePassword = () => {
        setShowPassword(!showPassword);
    };
    const [state, action] = useActionState(signIn, undefined);

    return (
        <form className='flex flex-col gap-3' action={action}>
            {state?.message && (
                <p className='text-sm text-red-500'></p>
            )}

            <div>
                <Label htmlFor='email'>E-mail</Label>
                <Input id='email' type='email' placeholder='example@email.com' name='email' />
            </div>
            {state?.error?.email && (
                <p className='text-sm text-red-500'>{state.error.email}</p>
            )}

            <div>
                <Label htmlFor='password'>Senha</Label>
                <div className='relative'>
                    <Input
                        id='password'
                        type={`${showPassword ? "text" : "password"}`}
                        className='flex-1 pr-10'
                        placeholder='********'
                        name='password' />

                    <button
                        type='button'
                        onClick={hangleTogglePassword}
                        className='absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground cursor-pointer'
                        tabIndex={-1}>

                        {showPassword ? <Eye /> : <EyeOff />}
                    </button>
                </div>
            </div>
            {state?.error?.password && (
                <p className='text-sm text-red-500'>{state.error.password}</p>
            )}

            <Link className='underline text-sm' href="#">Esqueceu a sua senha?</Link>

            <SubmitButton>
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