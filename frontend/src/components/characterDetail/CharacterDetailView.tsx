import { Loader, Alert, Tabs } from '@mantine/core';
import styles from './CharacterDetailView.module.css';
import { useQuery } from '@tanstack/react-query';
import { fetchCharacter } from '../../api/character';
import { GeneralOverviewTab } from './Tabs/GeneralOVerviewTab';
import { NpcTab } from './Tabs/NpcTab';

const TabNames = {
  OVERVIEW: 'overview',
  NPC: 'npx',
  CREATURES: 'creatures',
  MATERIAL: 'material',
  OCCUPATION: 'occupation',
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
        className={styles['tabs-list']}
      >
        <Tabs.List>
          <Tabs.Tab
            className={styles['single-tab']}
            value={TabNames.OVERVIEW}
          >
            Überblick
          </Tabs.Tab>

          <Tabs.Tab
            className={styles['single-tab']}
            value={TabNames.NPC}
          >
            NPCs
          </Tabs.Tab>

          <Tabs.Tab
            className={styles['single-tab']}
            value={TabNames.CREATURES}
          >
            Kreaturen
          </Tabs.Tab>

          <Tabs.Tab
            className={styles['single-tab']}
            value={TabNames.MATERIAL}
          >
            Material
          </Tabs.Tab>

          <Tabs.Tab
            className={styles['single-tab']}
            value={TabNames.OCCUPATION}
          >
            Handwerk
          </Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value={TabNames.OVERVIEW}>
          <GeneralOverviewTab />
        </Tabs.Panel>

        <Tabs.Panel value={TabNames.NPC}>
          <NpcTab />
        </Tabs.Panel>

        <Tabs.Panel value={TabNames.CREATURES}>EMPTY</Tabs.Panel>

        <Tabs.Panel value={TabNames.MATERIAL}>EMPTY </Tabs.Panel>

        <Tabs.Panel value={TabNames.OCCUPATION}>EMPTY</Tabs.Panel>
      </Tabs>
    </section>
  );
}
