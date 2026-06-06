import { Text, Group, Stack, Avatar, ActionIcon, Loader, Paper } from '@mantine/core';
import { Trash, Warning } from '@phosphor-icons/react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { fetchPlayersByCampaignId, kickPlayerFromCampaign } from '../../api/campaigns';
import { StyledModal } from '../global/styledModal/StyledModal';
import { StyledDivider } from '../global/styledDivider/StyledDivider';
import { Button } from '../global/button/Button';

type ManagePlayersModalProps = {
  opened: boolean;
  onClose: () => void;
  campaignId: number;
};

export function ManagePlayersModal({
  opened,
  onClose,
  campaignId,
}: ManagePlayersModalProps) {
  const queryClient = useQueryClient();

  const [playerToRemove, setPlayerToRemove] = useState<{
    id: string;
    name: string;
  } | null>(null);

  const { data: players = [], isLoading } = useQuery({
    queryKey: ['campaign-players', campaignId],
    queryFn: () => fetchPlayersByCampaignId(campaignId),
    enabled: opened,
  });

  const removeMutation = useMutation({
    mutationFn: (playerId: string) => kickPlayerFromCampaign(campaignId, playerId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-players', campaignId] });
      queryClient.invalidateQueries({ queryKey: ['characters-in-campaign', campaignId] });
      setPlayerToRemove(null);
    },
    onError: error => {
      console.error(error);
    },
  });

  const onlyPlayers = players.filter((p: any) => p.role !== 'dm');

  const handleClose = () => {
    setPlayerToRemove(null);
    onClose();
  };

  return (
    <StyledModal
      opened={opened}
      onClose={handleClose}
      title='Spieler verwalten'
      size='lg'
    >
      <StyledDivider />
      <Stack mt='md'>
        {isLoading ? (
          <Group
            justify='center'
            py='xl'
          >
            <Loader />
          </Group>
        ) : onlyPlayers.length === 0 ? (
          <Text
            ta='center'
            py='xl'
          >
            Es befinden sich noch keine Mitspieler in dieser Kampagne.
          </Text>
        ) : (
          <Stack gap='md'>
            {onlyPlayers.map((player: any) => (
              <Paper
                key={player.id}
                withBorder
                p='sm'
                radius={0}
                style={{
                  backgroundColor: 'var(--mantine-color-darkblue-9)',
                  borderColor: 'var(--mantine-color-gold-9)',
                  borderWidth: '1px',
                  borderStyle: 'solid',
                }}
              >
                {playerToRemove?.id === player.id ? (
                  <Stack gap='sm'>
                    <Group
                      gap='xs'
                      c='red.8'
                    >
                      <Warning
                        size={20}
                        weight='bold'
                      />
                      <Text fw={600}>Achtung:</Text>
                    </Group>
                    <Text size='sm'>
                      Möchtest du <b>{player.name}</b> wirklich aus der Kampagne
                      entfernen?
                      <br />
                      Dadurch wird auch sein verknüpfter Charakter{' '}
                      <b>unwiderruflich gelöscht</b>.
                    </Text>
                    <Group
                      justify='flex-end'
                      mt='xs'
                    >
                      <Button
                        variant='outline'
                        onClick={() => setPlayerToRemove(null)}
                        disabled={removeMutation.isPending}
                      >
                        Abbrechen
                      </Button>
                      <Button
                        variant='filled'
                        loading={removeMutation.isPending}
                        onClick={() => removeMutation.mutate(player.id)}
                      >
                        Spieler entfernen
                      </Button>
                    </Group>
                  </Stack>
                ) : (
                  <Group
                    justify='space-between'
                    wrap='nowrap'
                  >
                    <Group gap='sm'>
                      <Avatar
                        color='blue'
                        radius='xl'
                      >
                        {player.name.charAt(0).toUpperCase()}
                      </Avatar>
                      <Text fw={500}>{player.name}</Text>
                    </Group>

                    <ActionIcon
                      color='red.8'
                      variant='subtle'
                      onClick={() =>
                        setPlayerToRemove({ id: player.id, name: player.name })
                      }
                    >
                      <Trash size={20} />
                    </ActionIcon>
                  </Group>
                )}
              </Paper>
            ))}
          </Stack>
        )}
      </Stack>
    </StyledModal>
  );
}
