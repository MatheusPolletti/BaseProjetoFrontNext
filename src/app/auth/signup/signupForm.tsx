"use client"

import React, { useActionState, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@radix-ui/react-label';
import SubmitButton from '@/components/ui/submitButton';
import { Eye, EyeOff } from 'lucide-react';
import { signUp } from '@/lib/auth';
import Link from 'next/link';

const SignupForm = () => {
    const [showPassword, setShowPassword] = useState(false);
    const handleTogglePassword = () => {
        setShowPassword(!showPassword);
    };
    const [state, action] = useActionState(signUp, undefined);

    return (
        <form className='flex flex-col gap-3' action={action}>
            {state?.message &&
                <p className='text-red-500'>
                    {state.message}
                </p>
            }

            <div>
                <Label htmlFor='name'>Nome</Label>
                <Input id='name' type='text' placeholder='Exemplo de exemplo' name='name' />
            </div>
            {state?.error?.name &&
                <p className='text-red-600'>
                    {state.error.name}
                </p>
            }

            <div>
                <Label htmlFor='email'>E-mail</Label>
                <Input id='email' type='email' placeholder='example@email.com' name='email' />
            </div>
            {state?.error?.email &&
                <p className='text-red-600'>
                    {state.error.email}
                </p>
            }

            <div>
                <Label htmlFor='password'>Senha</Label>
                <div className='relative'>
                    <Input id='password' type={`${showPassword ? "text" : "password"}`} className='flex-1 pr-10' placeholder='********' name='password' />
                    <button
                        type="button"
                        onClick={handleTogglePassword}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground cursor-pointer"
                        tabIndex={-1} >
                        {showPassword ? <Eye /> : <EyeOff />}
                    </button>
                </div>
            </div>
            {state?.error?.password &&
                <div>
                    <p>
                        A senha precisa ser:
                    </p>
                    <ul className='text-red-600'>
                        {state.error.password.map((error) =>
                            <li key={error}>{error}</li>)}
                    </ul>
                </div>
            }

            <SubmitButton>
                Cadastrar
            </SubmitButton>

            <div className='flex justify-between'>
                <p>
                    Já tem uma conta?
                </p>
                <Link className='underline' href={"/auth/signin"}>
                    Logar
                </Link>
            </div>
        </form>
    );
};

export default SignupForm;