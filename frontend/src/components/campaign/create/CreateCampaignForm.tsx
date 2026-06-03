// frontend/src/components/dashboard/CreateCampaignForm.tsx

import { Stack, TextInput, Textarea, Text, Center, Group } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { ImageSquareIcon, ScrollIcon } from '@phosphor-icons/react';
import { createCampaign } from '../../../api/campaigns';
import { StyledCard } from '../../global/styledCard/StyledCard';
import { StyledDividerWithLabel } from '../../global/styledDivider/StyledDivider';
import { Button } from '../../global/button/Button';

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
            {/* Placeholder Image*/}
            <StyledCard
              variant='simple'
              p='xl'
              bg='var(--mantine-color-navy-9)'
              style={{ border: '1px dashed var(--mantine-color-gold-6)' }}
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
                  <Text
                    fw={500}
                    c='var(--mantine-color-gold-4)'
                  >
                    Kampagnen-Bild hinzufügen
                  </Text>
                </Stack>
              </Center>
            </StyledCard>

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
