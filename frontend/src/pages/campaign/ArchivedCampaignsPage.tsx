import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  deleteCampaign,
  fetchArchivedCampaigns,
  leaveCampaign,
  patchArchiveStatus,
} from '../../api/campaigns';
import { Title, SimpleGrid } from '@mantine/core';
import { CampaignCard } from '../../components/campaign/CampaignCard';

export const ArchivedCampaignsPage = () => {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ['archivedCampaigns'],
    queryFn: fetchArchivedCampaigns,
  });

  const restoreMutation = useMutation({
    mutationFn: (id: number) => patchArchiveStatus(id, false),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['archivedCampaigns'] });
      queryClient.invalidateQueries({ queryKey: ['allCampaigns'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteCampaign(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['archivedCampaigns'] });
      queryClient.invalidateQueries({ queryKey: ['allCampaigns'] });
    },
  });

  const leaveMutation = useMutation({
    mutationFn: (id: number) => leaveCampaign(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['archivedCampaigns'] });
      queryClient.invalidateQueries({ queryKey: ['allCampaigns'] });
    },
  });

  if (isLoading) return <>Lädt...</>;
  if (!data || data.length === 0) return <>Keine archivierten Kampagnen.</>;

  return (
    <>
      <Title
        order={1}
        m='md'
      >
        Archivierte Kampagnen
      </Title>

      <SimpleGrid cols={3}>
        {data.map(campaign => {
          const isPlayer = campaign.userRole === 'player';
          const canManage = !isPlayer;

          return (
            <CampaignCard
              key={campaign.id}
              campaigns={[campaign]}
              isDM={canManage}
              onRestore={
                canManage || isPlayer
                  ? () => restoreMutation.mutate(campaign.id)
                  : undefined
              }
              onDelete={canManage ? () => deleteMutation.mutate(campaign.id) : undefined}
              onLeave={isPlayer ? () => leaveMutation.mutate(campaign.id) : undefined}
            />
          );
        })}
      </SimpleGrid>
    </>
  );
};
