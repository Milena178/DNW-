import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchArchivedCampaigns, patchArchiveStatus } from '../../api/campaigns';
import { Card, Text, Button, Stack, Title, SimpleGrid } from '@mantine/core';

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

  if (isLoading) return <>Lädt...</>;
  if (!data || data.length === 0) return <>Keine archivierten Kampagnen.</>;

  return (
    <>
      <Title
        order={1}
        mb='md'
      >
        Archivierte Kampagnen
      </Title>
      <SimpleGrid cols={3}>
        {data.map(campaign => (
          <Card
            key={campaign.id}
            shadow='sm'
            padding='md'
          >
            <Text
              fw={500}
              mb='md'
            >
              {campaign.title}
            </Text>
            <Text
              c='dimmed'
              size='sm'
              mb='md'
            >
              {campaign.description ?? 'Keine Beschreibung'}
            </Text>
            <Stack gap='xs'>
              <Button
                fullWidth
                onClick={() => restoreMutation.mutate(campaign.id)}
                loading={restoreMutation.isPending}
              >
                Wiederherstellen
              </Button>
            </Stack>
          </Card>
        ))}
      </SimpleGrid>
    </>
  );
};
