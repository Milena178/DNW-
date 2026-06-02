import { Loader, Alert } from '@mantine/core';
import styles from './CharacterDetailView.module.css';
import { useQuery } from '@tanstack/react-query';
import { fetchCharacterByCampaignIdAndPlayerName } from '../../api/character';
import { GeneralOverviewTab } from './Tabs/GeneralOverviewTab';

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
      const data = await fetchCharacterByCampaignIdAndPlayerName(
        campaignId ?? '',
        playerName
      );

      return data;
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
      abilities={data.characterAbilities}
    />
  );
}
