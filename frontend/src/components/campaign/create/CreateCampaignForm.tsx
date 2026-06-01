// frontend/src/components/dashboard/CreateCampaignForm.tsx

import {
  Card,
  Stack,
  Title,
  Divider,
  TextInput,
  Textarea,
  Button,
  Text,
  Center,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { FlagIcon, ImageSquareIcon, ScrollIcon } from '@phosphor-icons/react';
import { createCampaign } from '../../../api/campaigns';

type CreateCampaignFormValues = {
  title: string;
  description: string;
};

export const CreateCampaignForm = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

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
      // User ist garantiert DM nach dem Erstellen
      navigate(`/campaign/${result.data.id}`, { state: { role: 'dm' } });
    },
  });

  const handleSubmit = (values: CreateCampaignFormValues) => {
    mutate({
      title: values.title.trim(),
      description: values.description.trim() || undefined,
    });
  };

  return (
    <Card
      withBorder
      shadow='sm'
      radius='md'
      p='xl'
      maw={560}
      w='100%'
    >
      <Stack gap='lg'>
        <Title order={3}>Neue Kampagne erstellen</Title>
        <Divider my='xs' />

        {isError && (
          <Text
            c='red'
            size='sm'
          >
            {(error as Error)?.message ?? 'Ein Fehler ist aufgetreten.'}
          </Text>
        )}

        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack gap='md'>
            {/* PLATZHALTER BILD */}
            <Card
              withBorder
              radius='md'
              p='xl'
              bg='var(--mantine-color-gray-0)'
            >
              <Center>
                <Stack
                  align='center'
                  gap='xs'
                >
                  <ImageSquareIcon
                    size={48}
                    color='var(--mantine-color-gray-5)'
                  />
                  <Text
                    fw={500}
                    c='dimmed'
                  >
                    Kampagnen-Bild hinzufügen
                  </Text>
                </Stack>
              </Center>
            </Card>
            <TextInput
              label='Titel'
              placeholder='Name der Kampagne ...'
              required
              leftSection={<FlagIcon size={18} />}
              key={form.key('title')}
              {...form.getInputProps('title')}
            />

            <Textarea
              label='Beschreibung'
              placeholder='Worum geht es in dieser Kampagne? (optional)'
              leftSection={<ScrollIcon size={18} />}
              autosize
              minRows={3}
              maxRows={6}
              key={form.key('description')}
              {...form.getInputProps('description')}
            />

            <Button
              type='submit'
              loading={isPending}
              fullWidth
              mt='sm'
            >
              Kampagne erstellen
            </Button>
          </Stack>
        </form>
      </Stack>
    </Card>
  );
};
