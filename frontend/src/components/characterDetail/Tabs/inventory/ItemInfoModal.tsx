import { Text, Group, Badge, Stack, Divider, ScrollArea } from '@mantine/core';
import { StyledModal } from '../../../global/styledModal/StyledModal';
import type { ReactNode } from 'react';
import { Button } from '../../../global/button/Button';

export type ModalDataType = {
  id: string;
  name: string;
  itemType: string;
  rarity?: string;
  attributes: Array<{ label: string; value: ReactNode }>;
  description?: string;
};

type ItemInfoModalProps = {
  opened: boolean;
  onClose: () => void;
  itemData: ModalDataType | null;
  isActive: boolean;
  /* eslint-disable no-unused-vars*/
  onEquip: (id: string) => void;
  onUnequip: (id: string) => void;
  onDrop: (id: string) => void;
  /* eslint-enable no-unused-vars*/
};

export const ItemInfoModal = ({
  opened,
  onClose,
  itemData,
  isActive,
  onEquip,
  onUnequip,
  onDrop,
}: ItemInfoModalProps) => {
  if (!itemData) return null;

  return (
    <StyledModal
      opened={opened}
      onClose={onClose}
      title={itemData.name}
    >
      <ScrollArea.Autosize
        mah='70vh'
        offsetScrollbars
      >
        <Stack
          gap='md'
          mt='sm'
          pb='sm'
        >
          {/* Typ + Seltenheit */}
          <Group justify='space-between'>
            <Text
              size='sm'
              c='dimmed'
            >
              {itemData.itemType}
            </Text>
            {itemData.rarity && (
              <Badge
                variant='light'
                color='darkblue'
              >
                {itemData.rarity}
              </Badge>
            )}
          </Group>

          <Divider color='var(--mantine-color-darkblue-9)' />

          {/* Attribute je nach Item */}
          <Stack gap='xs'>
            {itemData.attributes.map((attr, idx) => (
              <Group
                key={idx}
                justify='space-between'
              >
                <Text
                  size='sm'
                  fw={500}
                  c='var(--mantine-color-gray-4)'
                >
                  {attr.label}
                </Text>
                <Text
                  size='sm'
                  fw={600}
                  c='var(--mantine-color-gray-1)'
                >
                  {attr.value}
                </Text>
              </Group>
            ))}
          </Stack>

          {/* Beschreibung */}
          {itemData.description && (
            <>
              <Divider color='var(--mantine-color-darkblue-9)' />
              <Text>Beschreibung:</Text>
              <Text
                size='sm'
                c='var(--mantine-color-gold-2)'
                fs='italic'
                style={{ whiteSpace: 'pre-wrap' }}
              >
                {itemData.description}
              </Text>
            </>
          )}

          <Divider
            color='var(--mantine-color-darkblue-9)'
            mt='sm'
          />

          {/* Buttons */}
          <Group
            justify='space-between'
            mt='xs'
            wrap='nowrap'
          >
            <Button
              variant='outline'
              onClick={() => {
                onDrop(itemData.id);
                onClose();
              }}
            >
              Wegwerfen
            </Button>

            {isActive ? (
              <Button
                variant='filled'
                onClick={() => {
                  onUnequip(itemData.id);
                  onClose();
                }}
              >
                Ablegen
              </Button>
            ) : (
              <Button
                variant='filled'
                onClick={() => {
                  onEquip(itemData.id);
                  onClose();
                }}
              >
                Ausrüsten
              </Button>
            )}
          </Group>
        </Stack>
      </ScrollArea.Autosize>
    </StyledModal>
  );
};
