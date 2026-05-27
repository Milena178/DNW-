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

export const CampaignOverviewPage = () => {
  const { data } = useQuery({
    queryKey: ['allCampaigns'],
    queryFn: () => fetchAllCampaigns(),
  });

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

  // TEMPORÄR - hier muss das Backend später die verschiedenen Rollen geben
  const dmCampaigns = (data as CampaignSelectType[]).filter(c => !c.isArchived);
  const playerCampaigns = (data as CampaignSelectType[]).filter(c => !c.isArchived);

  return (
    <>
      <h1>Deine Kampagnen</h1>

      {/* Bereich für DM-Kampagnen */}
      <h2>Hier bist du Dungeon-Master</h2>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <Button
          variant='filled'>
          Neue Kampagne erstellen</Button>
      </div>
      <CampaignCarousel
        campaigns={dmCampaigns}
        isDM={true}
        onArchive={id => archiveMutation.mutate(id)}
        onDelete={id => deleteMutation.mutate(id)}
      />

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
      <CampaignCarousel
        campaigns={playerCampaigns}
        isDM={false}
        onArchive={id => archiveMutation.mutate(id)}
      />

      {/* Popup zum Kampagnenbeitritt */}
      <JoinCampaignModal
        opened={opened}
        onClose={close}
        campaigns={data as CampaignSelectType[]}
      />
    </>
  );
};
