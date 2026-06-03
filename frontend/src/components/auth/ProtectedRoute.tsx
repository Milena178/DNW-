import { Navigate, Outlet } from 'react-router';
import { Center, Loader } from '@mantine/core';
import { useSession } from '../../api/authClient';

export const ProtectedRoute = () => {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return (
      <Center style={{ minHeight: '100vh' }}>
        <Loader color='var(--mantine-color-gold-5)' />
      </Center>
    );
  }

  if (!session?.user) {
    return (
      <Navigate
        to='/login'
        replace
      />
    );
  }

  return <Outlet />;
};
