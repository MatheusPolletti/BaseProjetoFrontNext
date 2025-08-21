"use client"

import React from 'react';
import Link from 'next/link';
import { signOut, useSession } from 'next-auth/react';

const SignInButton = () => {
  const session = useSession()

  return (
    <div className='flex items-center gap-2 ml-auto'>
      {!session || !session.data?.user ? (
        <>
          <Link href={"/auth/signin"}>
            Logar
          </Link>

          <Link href={"/auth/signup"}>
            Cadastrar
          </Link>
        </>
      )
        : (
          <>
            <div className='flex gap-4 pr-2'>
              <p className='cursor-default'>
                {session?.data?.user.name}
              </p>
              <button className='cursor-pointer' onClick={() => signOut({
                redirect: true
              })}>
                Sair
              </button>
            </div>
          </>
        )
      }
    </div>
  );
};

export default SignInButton;