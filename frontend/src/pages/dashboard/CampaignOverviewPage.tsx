import { useDisclosure } from '@mantine/hooks';
import {
  fetchAllCampaigns,
  deleteCampaign,
  patchArchiveStatus,
} from '../../api/campaigns';
import { CampaignCarousel } from '../../components/dashboard/CampaignCarousel';
import { JoinCampaignModal } from '../../components/dashboard/JoinCampaignModal';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { CampaignSelectType } from '@shared/db/schema/campaigns';
import { Button } from '../../components/global/button/Button';
import { useNavigate } from 'react-router';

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
      <h1>Deine Kampagnen</h1>

      {/* Bereich für DM-Kampagnen */}
      <h2>Hier bist du Dungeon-Master</h2>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <Button
          variant='filled'
          onClick={() => navigate('/campaign/create')}
        >
          Neue Kampagne erstellen
        </Button>
      </div>

      {dmCampaigns.length > 0 ? (
        <CampaignCarousel
          campaigns={dmCampaigns}
          isDM={true}
          onArchive={id => archiveMutation.mutate(id)}
          onDelete={id => deleteMutation.mutate(id)}
        />
      ) : (
        <p>Du bist noch in keiner Kampagne als Dungeon-Master.</p>
      )}

      {/* Bereich für Spieler-Kampagnen */}
      <h2>Hier bist du Spieler</h2>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <Button
          onClick={open}
          variant='filled'
        >
          Einer Kampagne beitreten
        </Button>
      </div>

      {playerCampaigns.length > 0 ? (
        <CampaignCarousel
          campaigns={playerCampaigns}
          isDM={false}
          onArchive={id => archiveMutation.mutate(id)}
        />
      ) : (
        <p>Du bist noch in keiner Kampagne als Spieler.</p>
      )}

      {/* Popup zum Kampagnenbeitritt */}
      <JoinCampaignModal
        opened={opened}
        onClose={close}
        campaigns={data as CampaignSelectType[]}
      />
    </>
  );
};
