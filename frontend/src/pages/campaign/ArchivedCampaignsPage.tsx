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
          const isDM = campaign.userRole === 'dm' || campaign.userRole === 'player';

          return (
            <CampaignCard
              key={campaign.id}
              campaigns={[campaign]}
              isDM={isDM}
              onRestore={isDM ? () => restoreMutation.mutate(campaign.id) : undefined}
              onDelete={isDM ? () => deleteMutation.mutate(campaign.id) : undefined}
              onLeave={!isDM ? () => leaveMutation.mutate(campaign.id) : undefined}
            />
          );
        })}
      </SimpleGrid>
    </>
  );
};
