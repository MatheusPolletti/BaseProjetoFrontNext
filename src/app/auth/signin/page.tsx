import React from 'react';
import SigninForm from "./signinForm";

const SignInPage = () => {
    return (
        <div className='h-screen w-screen flex items-center justify-center bg-amber-100 cursor-default'>
            <div className='h-fit w-1/4 bg-white flex flex-col items-center justify-center rounded-2xl gap-3 pt-4 pb-4'>
                <h1>
                    Página de Login
                </h1>

                <SigninForm />
            </div>
        </div>
    );
};

export default SignInPage;