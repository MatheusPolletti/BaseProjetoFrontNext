'use client'

import React from 'react';
import Link from 'next/link';
import SignInButton from '../signInButton';
import { useSession } from 'next-auth/react';

const AppBar = () => {
    const { data: session } = useSession();

    return (
        <div className='p-2 shadow flex gap-3 bg-gradient-to-br from-blue-400 to-cyan-400 text-white'>

            {(session && session.user) && (
                <>
                    <Link href={"/"}>Home</Link>
                    <Link href={"/dashboard"}>DashBoard</Link>
                    <Link href={"/profile"}>Profile</Link>
                </>
            )}

            <SignInButton />
        </div>
    );
};

export default AppBar;