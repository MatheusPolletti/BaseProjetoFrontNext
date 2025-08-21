"use client"

import React, { PropsWithChildren } from 'react';
import { Button } from "@/components/ui/button";
import { useFormStatus } from 'react-dom';
import { Loader } from 'lucide-react';

const SubmitButton = ({ children, isPending }: PropsWithChildren<{ isPending: boolean }>) => { 

    return (
        <Button type='submit' aria-disabled={isPending} variant={'padraoAzul'}>
            {isPending ? <Loader className='animate-spin' /> : children}
        </Button>
    );
};

export default SubmitButton;