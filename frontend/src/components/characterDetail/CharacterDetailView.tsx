import { Loader, Alert, Tabs } from '@mantine/core';
import styles from './CharacterDetailView.module.css';
import { useQuery } from '@tanstack/react-query';
import { fetchCharacter } from '../../api/character';
import { GeneralOverviewTab } from './Tabs/GeneralOVerviewTab';
import { NpcTab } from './Tabs/NpcTab';

const TabNames = {
  OVERVIEW: 'overview',
  OVERVIEW_LABEL: 'Überblick',
  NPC: 'npc',
  NPC_LABEL: 'NPCs',
  CREATURES: 'creatures',
  CREATURES_LABEL: 'Kreaturen',
  MATERIAL: 'material',
  MATERIAL_LABEL: 'Material',
  OCCUPATION: 'occupation',
  OCCUPATION_LABEL: 'Handwerk',
} as const;

export function CharacterDetailView({ id }: { id: string | undefined }) {
  const characterId = id ? parseInt(id, 10) : null;

  const {
    data: character,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['character', characterId],
    queryFn: () => (characterId ? fetchCharacter(characterId) : null),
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

  return (
    <section className={styles['detail-view-wrapper']}>
      <Tabs
        defaultValue={TabNames.OVERVIEW}
        className={styles['tab-wrapper']}
      >
        <Tabs.List className={styles['tab-list']}>
          <Tabs.Tab
            className={styles['single-tab']}
            value={TabNames.OVERVIEW}
          >
            {TabNames.OVERVIEW_LABEL}
          </Tabs.Tab>

          <Tabs.Tab
            className={styles['single-tab']}
            value={TabNames.NPC}
          >
            {TabNames.NPC_LABEL}
          </Tabs.Tab>

          <Tabs.Tab
            className={styles['single-tab']}
            value={TabNames.CREATURES}
          >
            {TabNames.CREATURES_LABEL}
          </Tabs.Tab>

          <Tabs.Tab
            className={styles['single-tab']}
            value={TabNames.MATERIAL}
          >
            {TabNames.MATERIAL_LABEL}
          </Tabs.Tab>

          <Tabs.Tab
            className={styles['single-tab']}
            value={TabNames.OCCUPATION}
          >
            {TabNames.OCCUPATION_LABEL}
          </Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel
          className={styles['tab-panel']}
          value={TabNames.OVERVIEW}
        >
          <GeneralOverviewTab character={character} />
        </Tabs.Panel>

        <Tabs.Panel
          className={styles['tab-panel']}
          value={TabNames.NPC}
        >
          <NpcTab />
        </Tabs.Panel>

        <Tabs.Panel
          className={styles['tab-panel']}
          value={TabNames.CREATURES}
        >
          EMPTY
        </Tabs.Panel>

        <Tabs.Panel
          className={styles['tab-panel']}
          value={TabNames.MATERIAL}
        >
          EMPTY{' '}
        </Tabs.Panel>

        <Tabs.Panel
          className={styles['tab-panel']}
          value={TabNames.OCCUPATION}
        >
          EMPTY
        </Tabs.Panel>
      </Tabs>
    </section>
  );
}
