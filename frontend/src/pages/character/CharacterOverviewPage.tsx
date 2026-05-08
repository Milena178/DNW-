import { useQuery } from '@tanstack/react-query';
import { Outlet } from 'react-router';
import { fetchAllCharacters } from '../../api/character';
import { Card } from '@mantine/core';

export const CharacterOverviewPage = () => {
  const { data } = useQuery({
    queryKey: ['allCharacters'],
    queryFn: () => fetchAllCharacters(),
  });

  // const [opened, { open, close }] = useDisclosure(false);

  if (!data || data.length === 0) return <>KEINE CHARACTERE GEFUNDEN</>;

  return (
    <>
      <h1>Charaktere</h1>

      <Card>hallo</Card>

      <Outlet />
    </>
  );
};
