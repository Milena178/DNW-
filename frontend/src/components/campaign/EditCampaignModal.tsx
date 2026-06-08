import {
  Stack,
  TextInput,
  Textarea,
  Text,
  Center,
  Group,
  FileButton,
  Box,
  ActionIcon,
  Image,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Check, ImageSquareIcon, ScrollIcon, X } from '@phosphor-icons/react';
import { StyledCard } from '../global/styledCard/StyledCard';
import { StyledModal } from '../global/styledModal/StyledModal';
import { Button } from '../global/button/Button';
import { useEffect, useState } from 'react';
import type {
  CampaignSelectType,
  UpdateCampaignPayload,
} from '@shared/db/schema/campaigns';
import { updateCampaign } from '../../api/campaigns';
import { notifications } from '@mantine/notifications';

interface EditCampaignModalProps {
  campaign: CampaignSelectType;
  opened: boolean;
  onClose: () => void;
}

export const EditCampaignModal = ({
  campaign,
  opened,
  onClose,
}: EditCampaignModalProps) => {
  const queryClient = useQueryClient();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(campaign.image ?? null);

  const form = useForm<UpdateCampaignPayload>({
    initialValues: {
      title: campaign.title,
      description: campaign.description ?? '',
    },
    validate: {
      title: value => {
        if (!value || value.trim() === '') return 'Der Titel ist ein Pflichtfeld.';
        if (value.trim().length < 3)
          return 'Der Titel muss mindestens 3 Zeichen lang sein.';
        if (value.trim().length > 100)
          return 'Der Titel darf maximal 100 Zeichen lang sein.';
        return null;
      },
    },
  });

  useEffect(() => {
    if (opened) {
      form.setValues({
        title: campaign.title,
        description: campaign.description ?? '',
      });
      setImagePreview(campaign.image ?? null);
      setImageFile(null);
    }
  }, [opened, campaign]); // eslint-disable-line react-hooks/exhaustive-deps

  const { mutate, isPending } = useMutation({
    mutationFn: updateCampaign,
    onSuccess: result => {
      if (!result.success) {
        form.setFieldError('title', result.message);
        notifications.show({
          title: 'Fehler beim Speichern',
          message: result.message,
          color: 'error.5',
          icon: (
            <X
              size={18}
              weight='bold'
            />
          ),
        });
        return;
      }
      notifications.show({
        title: 'Gespeichert',
        message: 'Die Kampagne wurde erfolgreich aktualisiert.',
        color: 'gold.4',
        icon: (
          <Check
            size={18}
            weight='bold'
          />
        ),
      });
      queryClient.invalidateQueries({ queryKey: ['campaign', campaign.id] });
      queryClient.invalidateQueries({ queryKey: ['allCampaigns'] });
      onClose();
    },
  });

  const handleImageChange = (file: File | null) => {
    setImageFile(file);
    if (file) {
      const url = URL.createObjectURL(file);
      setImagePreview(url);
    } else {
      setImagePreview(null);
    }
  };

  useEffect(() => {
    return () => {
      if (imagePreview && imagePreview.startsWith('blob:')) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const handleSubmit = (values: UpdateCampaignPayload) => {
    const finalImage = imageFile ? imageFile : imagePreview === null ? null : undefined;

    mutate({
      id: campaign.id,
      payload: {
        title: values.title.trim(),
        description: values.description?.trim() || undefined,
        image: finalImage,
      },
    });
  };

  return (
    <StyledModal
      opened={opened}
      onClose={onClose}
      title='Kampagne bearbeiten'
      size='lg'
    >
      <Stack
        gap='lg'
        p='md'
      >
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack gap='md'>
            {/* Bild Upload Bereich */}
            {imagePreview ? (
              <Box pos='relative'>
                <Image
                  src={imagePreview}
                  radius='md'
                  h={200}
                  fit='cover'
                />
                <ActionIcon
                  variant='filled'
                  color='error.6'
                  radius='xl'
                  pos='absolute'
                  top={10}
                  right={10}
                  onClick={() => handleImageChange(null)}
                >
                  <X
                    size={16}
                    weight='bold'
                  />
                </ActionIcon>
              </Box>
            ) : (
              <FileButton
                onChange={handleImageChange}
                accept='image/png,image/jpeg'
              >
                {props => (
                  <StyledCard
                    {...props}
                    variant='simple'
                    p='xl'
                    bg='navy.9'
                    style={{
                      border: '1px dashed var(--mantine-color-gold-6)',
                      cursor: 'pointer',
                    }}
                  >
                    <Center>
                      <Stack
                        align='center'
                        gap='xs'
                      >
                        <ImageSquareIcon
                          size={48}
                          color='var(--mantine-color-gold-5)'
                        />
                        <Text fw={500}>Kampagnen-Bild ändern</Text>
                      </Stack>
                    </Center>
                  </StyledCard>
                )}
              </FileButton>
            )}

            <TextInput
              className='textInput'
              label='Titel'
              placeholder='Name der Kampagne ...'
              required
              {...form.getInputProps('title')}
            />

            <Textarea
              className='textInput'
              label={
                <Group
                  gap='xs'
                  mb={4}
                >
                  <ScrollIcon
                    size={18}
                    color='var(--mantine-color-gold-4)'
                  />
                  Beschreibung
                </Group>
              }
              autosize
              minRows={3}
              maxRows={6}
              {...form.getInputProps('description')}
            />

            <Group
              justify='flex-end'
              mt='xl'
            >
              <Button
                type='submit'
                variant='filled'
                loading={isPending}
              >
                Speichern
              </Button>
            </Group>
          </Stack>
        </form>
      </Stack>
    </StyledModal>
  );
};
