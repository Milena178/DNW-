import { Loader, Alert } from '@mantine/core';
import styles from './CharacterDetailView.module.css';
import { useQuery } from '@tanstack/react-query';
import { fetchCharacterById } from '../../api/character';
import { GeneralOverviewTab } from './tabs/GeneralOVerviewTab';

export function CharacterDetailView({ id }: { id: string | undefined }) {
  const characterId = id ? parseInt(id, 10) : null;

  const {
    data: character,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['character', characterId],
    queryFn: () => (characterId ? fetchCharacterById(characterId) : null),
    enabled: !!characterId,
  });

  if (isLoading) {
    return (
      <section className={styles['error-loading-wrapper']}>
        <Loader />
      </section>
    );
  }

  if (error || !character) {
    return (
      <section className={styles['error-loading-wrapper']}>
        <Alert
          title='Error'
          color='red'
        >
          {error instanceof Error ? error.message : 'Failed to load character'}
        </Alert>
      </section>
    );
  }

  return <GeneralOverviewTab character={character} />;
}
