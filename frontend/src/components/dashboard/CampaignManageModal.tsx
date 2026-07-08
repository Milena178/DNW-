import { useState } from 'react';
import type { CampaignSelectType } from '@shared/db/schema/campaigns';
import { Stack, Text, Image } from '@mantine/core';
import { StyledModal } from '../global/styledModal/StyledModal';
import { Button } from '../global/button/Button';
import { getCampaignImage } from '../../utils/campaignImage';
import { StyledDivider } from '../global/styledDivider/StyledDivider';

type Props = {
  opened: boolean;
  onClose: () => void;
  campaign: CampaignSelectType | null;
  isDM: boolean;
  // eslint-disable-next-line no-unused-vars
  onArchive?: (id: number) => void;
  // eslint-disable-next-line no-unused-vars
  onDelete?: (id: number) => void;
  // eslint-disable-next-line no-unused-vars
  onRestore?: (id: number) => void;
  // eslint-disable-next-line no-unused-vars
  onLeave?: (id: number) => void;
};

export function CampaignManageModal({
  opened,
  onClose,
  campaign,
  isDM,
  onArchive,
  onDelete,
  onRestore,
  onLeave,
}: Props) {
  const [confirm, setConfirm] = useState<
    'archive' | 'restore' | 'delete' | 'leave' | null
  >(null);

  if (!campaign) return null;

  const handleClose = () => {
    setConfirm(null);
    onClose();
  };

  if (confirm === 'archive') {
    return (
      <StyledModal
        opened={opened}
        onClose={handleClose}
        title='Kampagne archivieren'
        size='md'
      >
        <Text mb='md'>
          Möchtest du <b>{campaign.title}</b> wirklich archivieren?
        </Text>
        <Stack>
          <Button
            onClick={() => {
              onArchive?.(campaign.id);
              handleClose();
            }}
            variant='filled'
          >
            Ja, archivieren
          </Button>
          <Button
            variant='outline'
            onClick={() => setConfirm(null)}
          >
            Abbrechen
          </Button>
        </Stack>
      </StyledModal>
    );
  }

  if (confirm === 'restore') {
    return (
      <StyledModal
        opened={opened}
        onClose={handleClose}
        title='Kampagne wiederherstellen'
        size='md'
      >
        <Text mb='md'>
          Möchtest du <b>{campaign.title}</b> wirklich wiederherstellen?
        </Text>
        <Stack>
          <Button
            onClick={() => {
              onRestore?.(campaign.id);
              handleClose();
            }}
            variant='filled'
          >
            Ja, wiederherstellen
          </Button>
          <Button
            variant='outline'
            onClick={() => setConfirm(null)}
          >
            Abbrechen
          </Button>
        </Stack>
      </StyledModal>
    );
  }

  if (confirm === 'delete') {
    return (
      <StyledModal
        opened={opened}
        onClose={handleClose}
        title='Kampagne löschen'
      >
        <Text mb='xl'>
          Möchtest du <b>{campaign.title}</b> wirklich löschen? <br />
          <br />
          <Text
            component='span'
            c='red'
            fw={500}
          >
            Dies löscht die Kampagne mitsamt{' '}
            <b>allen darin gespielten Charakteren deiner Mitspieler</b> unwiderruflich!
          </Text>
        </Text>
        <Stack>
          <Button
            onClick={() => {
              onDelete?.(campaign.id);
              handleClose();
            }}
            variant='filled'
          >
            Ja, löschen
          </Button>
          <Button
            variant='outline'
            onClick={() => setConfirm(null)}
          >
            Abbrechen
          </Button>
        </Stack>
      </StyledModal>
    );
  }

  if (confirm === 'leave') {
    return (
      <StyledModal
        opened={opened}
        onClose={handleClose}
        title='Kampagne verlassen'
      >
        <Text mb='md'>
          Möchtest du <b>{campaign.title}</b> wirklich verlassen?
        </Text>
        <Stack>
          <Button
            onClick={() => {
              onLeave?.(campaign.id);
              handleClose();
            }}
            variant='filled'
          >
            Ja, verlassen
          </Button>
          <Button
            variant='outline'
            onClick={() => setConfirm(null)}
          >
            Abbrechen
          </Button>
        </Stack>
      </StyledModal>
    );
  }

  return (
    <StyledModal
      opened={opened}
      onClose={handleClose}
      title={campaign.title}
    >
      <StyledDivider />
      <Image
        src={campaign.image || undefined}
        alt={campaign.title}
        fallbackSrc={getCampaignImage(campaign.id)}
        radius={0}
        mt='sm'
        mb='sm'
        mah={200}
        fit='cover'
      />
      <StyledDivider />
      <Stack mt='sm'>
        {campaign.isArchived && onRestore ? (
          <Button
            variant='filled'
            onClick={() => setConfirm('restore')}
          >
            Wiederherstellen
          </Button>
        ) : null}

        {!campaign.isArchived && onArchive ? (
          <Button
            variant='filled'
            onClick={() => setConfirm('archive')}
          >
            Archivieren
          </Button>
        ) : null}

        {isDM ? (
          <Button
            variant='outline'
            onClick={() => setConfirm('delete')}
          >
            Löschen
          </Button>
        ) : (
          <Button
            variant='outline'
            onClick={() => setConfirm('leave')}
          >
            Aus Kampagne austreten
          </Button>
        )}
      </Stack>
    </StyledModal>
  );
}
