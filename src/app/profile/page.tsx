'use client'

import useAxiosAuth from '@/lib/hooks/useAxiosAuth';
import React, { useEffect, useState } from 'react';
import LoadingCircleSpinner from '@/components/ui/loadingCircleSpinner';

const ProfilePage = () => {
  const axiosAuth = useAxiosAuth();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchRequest = async () => {
    try {
      const response = await (await axiosAuth).get("/auth/protected");
      setData(response)
    }
    catch (error) {
      setData("Erro ao carregar as inormações");
    }
    finally {
      setLoading(false);
    };
  };

  useEffect(() => {
    fetchRequest();
  }, []);

  if (loading) {
    return (
      <div className='h-full flex justify-center items-center flex-col'>
        <LoadingCircleSpinner />
        <h1>
          Carregando...
        </h1>
      </div>
    );
  };

  return (
    <div>
      <h1>Profile Page</h1>
      {data ? (
        <p>
          {JSON.stringify(data, null, 2)}
        </p>
      ) :
        <p>
          Você não tem acesso.
        </p>
      }
    </div>
  );
};

export default ProfilePage;