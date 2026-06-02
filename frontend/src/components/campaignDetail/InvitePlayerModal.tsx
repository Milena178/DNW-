import { Text, Group, CopyButton, Tooltip, ActionIcon } from '@mantine/core';
import { CopyIcon, CheckIcon } from '@phosphor-icons/react';
import { StyledModal } from '../global/styledModal/StyledModal';

type InvitePlayerModalProps = {
  opened: boolean;
  onClose: () => void;
  campaignId: number;
};

export function InvitePlayerModal({
  opened,
  onClose,
  campaignId,
}: InvitePlayerModalProps) {
  return (
    <StyledModal
      title='Spieler einladen'
      opened={opened}
      onClose={onClose}
    >
      <Text
        size='sm'
        mb='lg'
      >
        Teile den folgenden Kampagnen-Code mit deinen Spielern. Sie können diesen Code auf
        ihrem Dashboard eingeben, um der Kampagne beizutreten.
      </Text>

      <Group
        justify='space-between'
        wrap='nowrap'
        bg='var(--mantine-color-navy-9)'
        p='md'
        style={{ border: '1px solid var(--mantine-color-gold-6)', borderRadius: '8px' }}
      >
        <Text
          fw={700}
          c='var(--mantine-color-gold-4)'
          size='xl'
          ml='sm'
          style={{ letterSpacing: '2px' }}
        >
          {campaignId}
        </Text>

        <CopyButton
          value={campaignId.toString()}
          timeout={2000}
        >
          {({ copied, copy }) => (
            <Tooltip
              label={copied ? 'Kopiert!' : 'Code kopieren'}
              withArrow
              position='left'
            >
              <ActionIcon
                color={copied ? 'teal' : 'gray'}
                variant='subtle'
                onClick={copy}
                size='lg'
              >
                {copied ? (
                  <CheckIcon size={24} />
                ) : (
                  <CopyIcon
                    size={24}
                    color='var(--mantine-color-gold-4)'
                  />
                )}
              </ActionIcon>
            </Tooltip>
          )}
        </CopyButton>
      </Group>
    </StyledModal>
  );
}
