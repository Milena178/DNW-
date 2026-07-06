import { useParams } from 'react-router';
import { CharacterDetailView } from '../../../components/characterDetail/CharacterDetailView';
import { Container, Loader } from '@mantine/core';
import { useSession } from '../../../api/authClient';

export const CharacterSingleViewPage = () => {
  const { id } = useParams();

  const { data: session, isPending } = useSession();
  const user = session?.user;

  if (isPending) {
    return (
      <Container
        size='sm'
        mt='xl'
        style={{ display: 'flex', justifyContent: 'center' }}
      >
        <Loader color='gold.4' />
      </Container>
    );
  }

  if (!user || !user.id) {
    return (
      <Container
        size='sm'
        mt='xl'
      >
        Du musst eingeloggt sein, um diesen Charakter zu sehen.
      </Container>
    );
  }

  return (
    <CharacterDetailView
      mode='player'
      campaignId={id}
      playerId={user.id}
    />
  );
};
