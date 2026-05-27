import { useState } from 'react';
import type { CampaignSelectType } from '@shared/db/schema/campaigns';
import { TextInput, Text } from '@mantine/core';
import { Button } from '../global/button/Button';
import { StyledModal } from '../global/styledModal/StyledModal';

type Props = {
  opened: boolean;
  onClose: () => void;
  campaigns: CampaignSelectType[];
};

export function JoinCampaignModal({ opened, onClose, campaigns }: Props) {
  const [joinCode, setJoinCode] = useState('');
  const [foundCampaign, setFoundCampaign] = useState<CampaignSelectType | null>(null);

  const handleSearch = () => {
    // Hier später die Kampagne mit dem Beitrittscode anzeigen.
    if (campaigns.length > 0) {
      setFoundCampaign(campaigns[0]);
    }
  };

  const handleClose = () => {
    setJoinCode('');
    setFoundCampaign(null);
    onClose();
  };

  return (
    <StyledModal
      opened={opened}
      onClose={handleClose}
      title='Kampagne beitreten'
      size='md'
    >
      {!foundCampaign ? (
        <>
          <TextInput
            placeholder='Gib einen Kampagnen-Code ein'
            value={joinCode}
            onChange={e => setJoinCode(e.currentTarget.value)}
          />

          <Button
            onClick={handleSearch}
            variant='filled'
          >
            Kampagne suchen
          </Button>
        </>
      ) : (
        <>
          <Text>{foundCampaign.title}</Text>

          <Text>{foundCampaign.description}</Text>

          <Button>Beitreten</Button>

          <Button
            variant='outline'
            onClick={handleClose}
          >
            Abbrechen
          </Button>
        </>
      )}
    </StyledModal>
  );
}
