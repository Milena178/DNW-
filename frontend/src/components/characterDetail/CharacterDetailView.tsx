import { Text, Alert, Group, Loader } from '@mantine/core';
import styles from './CharacterDetailView.module.css';
import { useQuery } from '@tanstack/react-query';
import {
  fetchCharacterByCampaignIdAndPlayerName,
  fetchCharacterDetailById,
} from '../../api/character';
import { GeneralOverviewTab } from './tabs/GeneralOverviewTab';
import { useNavigate } from 'react-router';
import { Button } from '../global/button/Button';

type CharacterDetailViewProps =
  | { mode: 'player'; campaignId?: string; playerId: string }
  | { mode: 'dm'; characterId: number };

export function CharacterDetailView(props: CharacterDetailViewProps) {
  const isDmMode = props.mode === 'dm';
  const campaignId = isDmMode ? undefined : props.campaignId;
  const playerId = isDmMode ? undefined : props.playerId;
  const characterId = isDmMode ? props.characterId : undefined;
  const shouldFetch = isDmMode ? !!characterId : !!campaignId && !!playerId;

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: isDmMode
      ? ['character', 'detail', characterId]
      : ['character', playerId, campaignId],
    queryFn: () =>
      isDmMode
        ? fetchCharacterDetailById(props.characterId)
        : fetchCharacterByCampaignIdAndPlayerName(campaignId ?? ''),
    enabled: shouldFetch,
  });

  const navigate = useNavigate();

  if (error) {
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

  if (isLoading || (isFetching && !data)) {
    return (
      <section className={styles['error-loading-wrapper']}>
        <Loader />
      </section>
    );
  }

  if (!isDmMode && (!data || !data.character)) {
    return (
      <Group className={styles['create-character']}>
        <Text c='var(--mantine-color-gold-6)'>
          Du hast noch keinen Charakter in dieser Kampagne. Erstelle einen Charakter, um
          loszulegen!
        </Text>

        <Button
          variant='outline'
          disabled={!campaignId}
          onClick={() => navigate(`/character/create?campaignId=${campaignId}`)}
        >
          Charakter erstellen
        </Button>
      </Group>
    );
  }

  if (!data || !data.character) {
    return (
      <section className={styles['error-loading-wrapper']}>
        <Text c='var(--mantine-color-gold-6)'>Kein Charakter gefunden.</Text>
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
