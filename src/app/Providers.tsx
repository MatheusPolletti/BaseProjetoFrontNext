// useSession = Pegar a sessão, seguindo as regras do react, em clients
// getSession = igual o useSession, mas sem as regras do react
// getServerSession = pegar a sessão, mas pra componentes servers

'use client'

import { SessionProvider } from 'next-auth/react';
import React, { ReactNode } from 'react';

interface Props {
    children: ReactNode;
};

const Providers = ({ children }: Props) => {
    return (
        <SessionProvider>
            {children}
        </SessionProvider>
    );
};

export default Providers;