import { Loader, Alert } from '@mantine/core';
import styles from './CharacterDetailView.module.css';
import { useQuery } from '@tanstack/react-query';
import {
  fetchCharacterByCampaignIdAndPlayerName,
  fetchCharacterDetailById,
} from '../../api/character';
import { GeneralOverviewTab } from './tabs/GeneralOverviewTab';

type CharacterDetailViewProps =
  | { mode: 'player'; campaignId?: string; playerId: string }
  | { mode: 'dm'; characterId: number };

export function CharacterDetailView(props: CharacterDetailViewProps) {
  const isDmMode = props.mode === 'dm';

  const { data, isLoading, error } = useQuery({
    queryKey: isDmMode
      ? ['character', 'detail', props.characterId]
      : ['character', props.playerId, props.campaignId],
    queryFn: () =>
      isDmMode
        ? fetchCharacterDetailById(props.characterId)
        : fetchCharacterByCampaignIdAndPlayerName(props.campaignId ?? ''),
    enabled: isDmMode ? !!props.characterId : !!props.campaignId && !!props.playerId,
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
      abilities={data.characterAbilities}
    />
  );
}
