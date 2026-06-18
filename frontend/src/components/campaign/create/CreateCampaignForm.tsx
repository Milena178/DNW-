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
import { useNavigate } from 'react-router';
import { ImageSquareIcon, ScrollIcon, X } from '@phosphor-icons/react';
import { createCampaign } from '../../../api/campaigns';
import { StyledCard } from '../../global/styledCard/StyledCard';
import { StyledDividerWithLabel } from '../../global/styledDivider/StyledDivider';
import { Button } from '../../global/button/Button';
import { useEffect, useState } from 'react';

type CreateCampaignFormValues = {
  title: string;
  description: string;
};

export const CreateCampaignForm = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const form = useForm<CreateCampaignFormValues>({
    initialValues: {
      title: '',
      description: '',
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

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: createCampaign,
    onSuccess: result => {
      if (!result.success) {
        form.setFieldError('title', result.message);
        return;
      }
      queryClient.invalidateQueries({ queryKey: ['allCampaigns'] });
      navigate(`/campaign/${result.data.id}`, { state: { role: 'dm' } });
    },
  });

  const handleImageChange = (file: File | null) => {
    setImageFile(file);
    if (file) {
      const url = URL.createObjectURL(file); // für das Preview
      setImagePreview(url);
    } else {
      setImagePreview(null);
    }
  };

  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const handleSubmit = (values: CreateCampaignFormValues) => {
    mutate({
      title: values.title.trim(),
      description: values.description.trim() || undefined,
      image: imageFile || undefined,
    });
  };

  return (
    <StyledCard
      variant='normal'
      p='xl'
      w='100%'
    >
      <Stack gap='lg'>
        <StyledDividerWithLabel label='Neue Kampagne' />

        {isError && (
          <Text
            c='error.5'
            size='sm'
            ta='center'
          >
            {(error as Error)?.message ?? 'Ein Fehler ist aufgetreten.'}
          </Text>
        )}

        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack gap='md'>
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
                        <Text fw={500}>Kampagnen-Bild hinzufügen</Text>
                      </Stack>
                    </Center>
                  </StyledCard>
                )}
              </FileButton>
            )}

            <TextInput
              className='textInput'
              styles={{ label: { width: '100%', textAlign: 'left', display: 'block' } }}
              label='Titel'
              placeholder='Name der Kampagne ...'
              required
              key={form.key('title')}
              {...form.getInputProps('title')}
            />

            <Textarea
              className='textInput'
              styles={{ label: { width: '100%', textAlign: 'left', display: 'block' } }}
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
              placeholder='Worum geht es in dieser Kampagne? (optional)'
              autosize
              minRows={3}
              maxRows={6}
              key={form.key('description')}
              {...form.getInputProps('description')}
            />

            <Group
              justify='flex-end'
              mt='md'
            >
              <Button
                type='submit'
                variant='filled'
              >
                {isPending ? 'Wird erstellt...' : 'Kampagne erstellen'}
              </Button>
            </Group>
          </Stack>
        </form>
      </Stack>
    </StyledCard>
  );
};
