import { useState } from 'react';
import { Text, Loader, Alert, TextInput } from '@mantine/core';
import { Button } from '../global/button/Button';
import { StyledModal } from '../global/styledModal/StyledModal';
import { useNavigate } from 'react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { joinCampaignByCode } from '../../api/campaigns';
import { InfoIcon } from '@phosphor-icons/react';

type Props = {
  opened: boolean;
  onClose: () => void;
};

export function JoinCampaignModal({ opened, onClose }: Props) {
  const [joinCode, setJoinCode] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const joinMutation = useMutation({
    mutationFn: (code: string) => joinCampaignByCode(code),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allCampaigns'] });
      queryClient.invalidateQueries({ queryKey: ['archivedCampaigns'] });
      handleClose();
      navigate(`/campaign/${joinCode}/overview`);
    },
    onError: (error: Error) => {
      setErrorMessage(error.message);
    },
  });

  const handleJoin = () => {
    setErrorMessage(null);
    if (!joinCode.trim()) {
      setErrorMessage('Bitte gib einen Code ein.');
      return;
    }
    joinMutation.mutate(joinCode);
  };

  const handleClose = () => {
    setJoinCode('');
    setErrorMessage(null);
    joinMutation.reset();
    onClose();
  };

  return (
    <StyledModal
      opened={opened}
      onClose={handleClose}
      title='Kampagne beitreten'
      size='md'
    >
      <Text
        size='sm'
        mb='md'
        c='dimmed'
      >
        Gib den Einladungscode (ID) ein, den du von deinem Dungeon Master erhalten hast.
      </Text>

      <TextInput
        className='textInput'
        placeholder='z.B. 42'
        value={joinCode}
        onChange={e => {
          setJoinCode(e.currentTarget.value);
          setErrorMessage(null);
        }}
        disabled={joinMutation.isPending}
        mb='md'
        onKeyDown={e => e.key === 'Enter' && handleJoin()}
      />

      {errorMessage && (
        <Alert
          icon={<InfoIcon size={16} />}
          color='red'
          mb='md'
          variant='light'
        >
          {errorMessage}
        </Alert>
      )}

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
        <Button
          onClick={handleJoin}
          variant='filled'
          disabled={!joinCode.trim() || joinMutation.isPending}
        >
          {joinMutation.isPending ? (
            <Loader
              size='sm'
              color='white'
            />
          ) : (
            'Beitreten'
          )}
        </Button>
      </div>
    </StyledModal>
  );
}
