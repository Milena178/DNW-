import { Loader, Alert } from '@mantine/core';
import styles from './CharacterDetailView.module.css';
import { useQuery } from '@tanstack/react-query';
import { fetchCharacterByCampaignIdAndPlayerName } from '../../api/character';
import { GeneralOverviewTab } from './Tabs/GeneralOVerviewTab';
import { fetchCharacterAbilitiesByCharacterId } from '../../api/characterAbilities';

export function CharacterDetailView({ campaignId }: { campaignId?: string }) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['character', 'admin', campaignId],
    queryFn: async () => {
      const character = await fetchCharacterByCampaignIdAndPlayerName(
        campaignId ?? '',
        'admin'
      );
      if (character == null) return null;

      const abilities = await fetchCharacterAbilitiesByCharacterId(character.id);
      return { character, abilities };
    },
  });

  if (isLoading) {
    return (
      <section className={styles['error-loading-wrapper']}>
        <Loader />
      </section>
    );
  }

  if (error || !data) {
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

  return (
    <GeneralOverviewTab
      character={data.character}
      abilities={data.abilities ?? []}
    />
  );
}
