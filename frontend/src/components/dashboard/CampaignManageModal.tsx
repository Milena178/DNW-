import { Modal, Button, Stack, Text } from '@mantine/core';
import { useState } from 'react';
import type { CampaignSelectType } from '@shared/db/schema/campaigns';

type Props = {
  opened: boolean;
  onClose: () => void;
  campaign: CampaignSelectType | null;
  isDM: boolean;
  // eslint-disable-next-line no-unused-vars
  onArchive?: (_id: number) => void;
  // eslint-disable-next-line no-unused-vars
  onDelete?: (_id: number) => void;
};

export function CampaignManageModal({
  opened,
  onClose,
  campaign,
  isDM,
  onArchive,
  onDelete,
}: Props) {
  const [confirm, setConfirm] = useState<'archive' | 'delete' | null>(null);

  if (!campaign) return null;

  const handleClose = () => {
    setConfirm(null);
    onClose();
  };

  if (confirm === 'archive') {
    return (
      <Modal
        opened={opened}
        onClose={handleClose}
        title='Kampagne archivieren'
        centered
      >
        <Text mb='md'>
          Möchtest du <b>{campaign.title}</b> wirklich archivieren?
        </Text>
        <Stack>
          <Button
            color='yellow'
            fullWidth
            onClick={() => {
              onArchive?.(campaign.id);
              handleClose();
            }}
          >
            Ja, archivieren
          </Button>
          <Button
            variant='outline'
            fullWidth
            onClick={() => setConfirm(null)}
          >
            Abbrechen
          </Button>
        </Stack>
      </Modal>
    );
  }

  if (confirm === 'delete') {
    return (
      <Modal
        opened={opened}
        onClose={handleClose}
        title='Kampagne löschen'
        centered
      >
        <Text mb='md'>
          Möchtest du <b>{campaign.title}</b> wirklich <b>unwiderruflich</b> löschen?
        </Text>
        <Stack>
          <Button
            color='red'
            fullWidth
            onClick={() => {
              onDelete?.(campaign.id);
              handleClose();
            }}
          >
            Ja, löschen
          </Button>
          <Button
            variant='outline'
            fullWidth
            onClick={() => setConfirm(null)}
          >
            Abbrechen
          </Button>
        </Stack>
      </Modal>
    );
  }

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      title={campaign.title}
      centered
    >
      <Text
        c='dimmed'
        mb='md'
      >
        {campaign.description ?? 'Keine Beschreibung vorhanden'}
      </Text>
      <Stack>
        <Button
          color='yellow'
          variant='filled'
          fullWidth
          onClick={() => setConfirm('archive')}
        >
          Archivieren
        </Button>
        {isDM && (
          <Button
            color='red'
            variant='filled'
            fullWidth
            onClick={() => setConfirm('delete')}
          >
            Löschen
          </Button>
        )}
      </Stack>
    </Modal>
  );
}
