import { getSession } from '@/lib/session';
import React from 'react';

const Home = async () => {
  const session = await getSession();
  console.log({ session })

  return (
    <div>Home</div>
  );
};

export default Home;