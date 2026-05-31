import { Loader, Alert } from '@mantine/core';
import styles from './CharacterDetailView.module.css';
import { useQuery } from '@tanstack/react-query';
import { fetchCharacterByCampaignIdAndPlayerName } from '../../api/character';
import { fetchCharacterAbilitiesByCharacterId } from '../../api/characterAbilities';
import { GeneralOverviewTab } from './tabs/GeneralOVerviewTab';

// 1. playerName zu den Props hinzugefügt
export function CharacterDetailView({
  campaignId,
  playerName,
}: {
  campaignId?: string;
  playerName: string;
}) {
  console.log(
    `🛠️ CharacterDetailView lädt. Kampagne: ${campaignId} | Spieler: "${playerName}"`
  );
  const { data, isLoading, error } = useQuery({
    queryKey: ['character', playerName, campaignId],
    queryFn: async () => {
      const character = await fetchCharacterByCampaignIdAndPlayerName(
        campaignId ?? '',
        playerName
      );
      if (character == null) return null;

      const abilities = await fetchCharacterAbilitiesByCharacterId(character.id);
      return { character, abilities };
    },
    enabled: !!campaignId && !!playerName,
  });

  if (isLoading || !playerName) {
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
