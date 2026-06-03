import { Text, Group } from '@mantine/core';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { leaveCampaign } from '../../api/campaigns';
import { StyledModal } from '../global/styledModal/StyledModal';
import { Button } from '../global/button/Button';

type LeaveCampaignModalProps = {
  opened: boolean;
  onClose: () => void;
  campaignId: number;
  campaignTitle: string;
};

export function LeaveCampaignModal({
  opened,
  onClose,
  campaignId,
  campaignTitle,
}: LeaveCampaignModalProps) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const leaveMutation = useMutation({
    mutationFn: () => leaveCampaign(campaignId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allCampaigns'] });
      onClose();
      navigate('/dashboard');
    },
    onError: error => {
      console.error('Fehler beim Verlassen der Kampagne:', error);
    },
  });

  return (
    <StyledModal
      opened={opened}
      onClose={onClose}
      title='Kampagne verlassen'
    >
      <Text mb='xl'>
        Bist du sicher, dass du die Kampagne <strong>{campaignTitle}</strong> wirklich
        verlassen möchtest?
      </Text>

      <Group justify='flex-end'>
        <Button
          variant='filled'
          onClick={() => leaveMutation.mutate()}
          loading={leaveMutation.isPending}
        >
          Ja, Kampagne verlassen
        </Button>
      </Group>
    </StyledModal>
  );
}
