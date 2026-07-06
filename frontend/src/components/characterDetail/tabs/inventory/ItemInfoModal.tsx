import {
  Text,
  Group,
  Badge,
  Stack,
  Divider,
  ScrollArea,
  NumberInput,
} from '@mantine/core';
import { StyledModal } from '../../../global/styledModal/StyledModal';
import { useEffect, useState, type ReactNode } from 'react';
import { Button } from '../../../global/button/Button';

export type ModalDataType = {
  id: number;
  name: string;
  itemType: string;
  rarity?: string;
  rarityColor?: string;
  attributes: Array<{ label: string; value: ReactNode }>;
  description?: string;
  quantity?: number;
};

type ItemInfoModalProps = {
  opened: boolean;
  onClose: () => void;
  itemData: ModalDataType | null;
  isActive?: boolean;
  /* eslint-disable no-unused-vars*/
  onEquip?: (id: number, amount: number) => void;
  onUnequip?: (id: number, amount: number) => void;
  onDrop?: (id: number, amount: number) => void;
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
  const [amount, setAmount] = useState<number>(1);

  const itemQuantity = itemData?.quantity ?? 1;

  const hasActions = Boolean(onEquip || onUnequip || onDrop);

  useEffect(() => {
    if (itemData) setAmount(itemQuantity);
  }, [itemData, itemQuantity]);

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
                autoContrast
                color={itemData.rarityColor || 'grey'}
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

          {itemQuantity > 1 && (
            <>
              <Divider
                color='var(--mantine-color-darkblue-9)'
                mt='sm'
              />
              <NumberInput
                className='textInput'
                label='Menge auswählen'
                description='Wie viele Items möchtest du bewegen/wegwerfen?'
                value={amount}
                onChange={val => setAmount(Number(val) || 1)}
                min={1}
                max={itemQuantity}
                allowDecimal={false}
                allowNegative={false}
              />
            </>
          )}

          <Divider
            color='var(--mantine-color-darkblue-9)'
            mt='sm'
          />

          {/* Buttons */}
          {hasActions && (
            <>
              <Divider
                color='var(--mantine-color-darkblue-9)'
                mt='sm'
              />
              <Group
                justify='space-between'
                mt='xs'
                wrap='nowrap'
              >
                {onDrop && (
                  <Button
                    variant='outline'
                    onClick={() => {
                      onDrop(itemData.id, amount);
                      onClose();
                    }}
                  >
                    Wegwerfen
                  </Button>
                )}

                {isActive
                  ? onUnequip && (
                      <Button
                        variant='filled'
                        onClick={() => {
                          onUnequip(itemData.id, amount);
                          onClose();
                        }}
                      >
                        Ablegen
                      </Button>
                    )
                  : onEquip && (
                      <Button
                        variant='filled'
                        onClick={() => {
                          onEquip(itemData.id, amount);
                          onClose();
                        }}
                      >
                        Ausrüsten
                      </Button>
                    )}
              </Group>
            </>
          )}
        </Stack>
      </ScrollArea.Autosize>
    </StyledModal>
  );
};
