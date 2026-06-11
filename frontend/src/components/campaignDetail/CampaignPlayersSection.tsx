import { Avatar, Button, Divider, Grid, Group, Loader, Stack, Text } from '@mantine/core';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import type { ReactNode } from 'react';
import { fetchPlayersByCampaignId } from '../../api/campaigns';
import { StyledCard } from '../global/styledCard/StyledCard';
import styles from './CampaignDetailTab.module.css';

type PlayerType = {
  id: string;
  name: string;
  role: 'dm' | 'player';
  image?: string | null;
};

type CampaignPlayersSectionProps = {
  campaignId: number;
  actionButton?: ReactNode;
};

export function CampaignPlayersSection({
  campaignId,
  actionButton,
}: CampaignPlayersSectionProps) {
  const { data: players = [], isLoading } = useQuery<PlayerType[]>({
    queryKey: ['players-in-campaign', campaignId],
    queryFn: () => fetchPlayersByCampaignId(campaignId),
  });

  const [expanded, setExpanded] = useState(false);
  const maxVisible = 3;
  const hasMore = players.length > maxVisible;
  const visiblePlayers = expanded ? players : players.slice(0, maxVisible);

  return (
    <>
      <Divider
        my='xl'
        color='var(--mantine-color-greyblue-3)'
        label={
          <Text
            fw={500}
            size='md'
            c='var(--mantine-color-greyblue-3)'
          >
            Deine Mitspieler{' '}
          </Text>
        }
        labelPosition='center'
      />

      <Group
        justify='flex-end'
        mb='md'
      >
        {actionButton && actionButton}
      </Group>

      {isLoading ? (
        <Group justify='center'>
          <Loader />
        </Group>
      ) : (
        <>
          <Grid gap='md'>
            {visiblePlayers.map(player => (
              <Grid.Col
                key={`player-${player.id}`}
                span={{ base: 12, sm: 6, lg: 4 }}
              >
                <StyledCard shadow='sm'>
                  <Group
                    gap='md'
                    wrap='nowrap'
                  >
                    <Avatar
                      src={player.image}
                      name={player.name}
                      size='lg'
                      radius='xl'
                      color={player.role === 'dm' ? 'gold' : 'darkblue'}
                    />

                    <Stack
                      gap={4}
                      className={styles['player-info-stack']}
                    >
                      <Text
                        size='xs'
                        c='dimmed'
                        fw={500}
                        tt='uppercase'
                        className={styles['meta-label']}
                      >
                        {player.role === 'dm' ? 'Dungeon Master' : 'Spieler'}
                      </Text>
                      <Text
                        fw={700}
                        size='md'
                        truncate
                      >
                        {player.name}
                      </Text>
                    </Stack>
                  </Group>
                </StyledCard>
              </Grid.Col>
            ))}
          </Grid>

          {hasMore && (
            <Group
              justify='center'
              mt='md'
            >
              <Button
                variant='subtle'
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? 'Weniger anzeigen' : `Alle ${players.length} anzeigen`}
              </Button>
            </Group>
          )}
        </>
      )}
    </>
  );
}
