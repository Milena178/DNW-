import { Text, Alert, Group } from '@mantine/core';
import styles from './CharacterDetailView.module.css';
import { useQuery } from '@tanstack/react-query';
import { fetchCharacterByCampaignIdAndPlayerName } from '../../api/character';
import { GeneralOverviewTab } from './tabs/GeneralOverviewTab';
import { useNavigate } from 'react-router';
import { Button } from '../global/button/Button';

export function CharacterDetailView({
  campaignId,
  playerId,
}: {
  campaignId?: string;
  playerId: string;
}) {
  console.log(
    `🛠️ CharacterDetailView lädt. Kampagne: ${campaignId} | Spieler: "${playerId}"`
  );
  const { data, isLoading, error } = useQuery({
    queryKey: ['character', playerId, campaignId],
    queryFn: async () => {
      const data = await fetchCharacterByCampaignIdAndPlayerName(campaignId ?? '');

      return data;
    },
    enabled: !!campaignId && !!playerId,
  });

  const navigate = useNavigate();

  if (isLoading || !playerId) {
    return (
      <Group className={styles['create-character']}>
        <Text c='var(--mantine-color-greyblue-6)'>
          Du hast noch keinen Charakter in dieser Kampagne. Erstelle einen Charakter, um
          loszulegen!
        </Text>

        <Button
          variant='outline'
          onClick={() => navigate(`/character/create?campaignId=${campaignId}`)}
        >
          Charakter erstellen
        </Button>
      </Group>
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
