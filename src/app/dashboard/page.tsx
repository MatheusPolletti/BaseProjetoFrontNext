import { authOptions } from '@/lib/authOptions';
import { Role } from '@/types/role';
import { getServerSession } from 'next-auth';
import React from 'react';

const DashBoard = async () => {
    const session = await getServerSession(authOptions);

    if (session?.user.role !== Role.ADMIN) {
        return ("Página disponível apenas para administradores.");
    };

    return (
        <div>Você é adm</div>
    );
};

export default DashBoard;