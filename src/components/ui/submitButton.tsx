"use client"

import React, { PropsWithChildren } from 'react';
import { Button } from "@/components/ui/button";
import { useFormStatus } from 'react-dom';
import { Loader } from 'lucide-react';

const SubmitButton = ({ children }: PropsWithChildren) => {
    const { pending } = useFormStatus();

    return (
        <Button type='submit' aria-disabled={pending} variant={'padraoAzul'}>
            {pending ? <Loader className='animate-spin' /> : children}
        </Button>
    );
};

export default SubmitButton;