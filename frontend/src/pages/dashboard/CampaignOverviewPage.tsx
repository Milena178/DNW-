import { useDisclosure } from '@mantine/hooks';
import {
  fetchAllCampaigns,
  deleteCampaign,
  patchArchiveStatus,
} from '../../api/campaigns';
import { CampaignCarousel } from '../../components/dashboard/CampaignCarousel';
import { JoinCampaignModal } from '../../components/dashboard/JoinCampaignModal';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '../../components/global/button/Button';
import { useNavigate } from 'react-router';
import { Title } from '@mantine/core';

export const CampaignOverviewPage = () => {
  const { data } = useQuery({
    queryKey: ['allCampaigns'],
    queryFn: () => fetchAllCampaigns(),
  });

  const navigate = useNavigate();

  const [opened, { open, close }] = useDisclosure(false);

  const queryClient = useQueryClient();
  const archiveMutation = useMutation({
    mutationFn: (id: number) => patchArchiveStatus(id, true),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['allCampaigns'] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteCampaign(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allCampaigns'] });
    },
  });

  if (!data || data.length === 0) return <>KEINE KAMPAGNEN GEFUNDEN</>;

  const dmCampaigns = data.filter(c => c.userRole === 'dm');
  const playerCampaigns = data.filter(c => c.userRole === 'player');

  return (
    <>
      {/* Buttons */}
      <Title
        order={1}
        mb='md'
      >
        Deine Kampagnen
      </Title>
      <div
        style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          marginBottom: '2rem',
        }}
      >
        <Button
          variant='filled'
          onClick={() => navigate('/campaign/create')}
        >
          Neue Kampagne erstellen
        </Button>
        <Button
          onClick={open}
          variant='filled'
        >
          Einer Kampagne beitreten
        </Button>
      </div>

      {/* Bereich für DM-Kampagnen – nur wenn User DM ist */}
      {dmCampaigns.length > 0 && (
        <>
          <Title order={2}>Hier bist du Dungeon-Master</Title>
          <CampaignCarousel
            campaigns={dmCampaigns}
            isDM={true}
            onArchive={id => archiveMutation.mutate(id)}
            onDelete={id => deleteMutation.mutate(id)}
          />
        </>
      )}

      {/* Bereich für Spieler-Kampagnen – nur wenn User Spieler ist */}
      {playerCampaigns.length > 0 && (
        <>
          <Title order={2}>Hier bist du Spieler</Title>
          <CampaignCarousel
            campaigns={playerCampaigns}
            isDM={false}
            onArchive={id => archiveMutation.mutate(id)}
          />
        </>
      )}

      {/* Popup zum Kampagnenbeitritt */}
      <JoinCampaignModal
        opened={opened}
        onClose={close}
      />
    </>
  );
};
