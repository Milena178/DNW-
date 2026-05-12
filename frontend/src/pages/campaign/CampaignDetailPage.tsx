import { ActionIcon, Box, Stack, Text } from '@mantine/core';
import { CampaignNavigation } from '../../components/campaign/CampaignNavigationTabs';
import { useNavigate } from 'react-router';
import { ArrowUUpLeftIcon } from '@phosphor-icons/react';

export const CampaignDetailPage = () => {
  const navigate = useNavigate();

  return (
    <Stack
      gap='xs'
      mt='xl'
    >
      <Box>
        <ActionIcon
          onClick={() => navigate('/dashboard')}
          variant='outline'
          style={{
            display: 'flex',
            padding: '0.25rem 0.5rem',
            width: '100px',
            marginBottom: '1rem',
          }}
        >
          <ArrowUUpLeftIcon style={{ marginRight: '0.75rem' }} />
          <Text>Back</Text>
        </ActionIcon>

        <CampaignNavigation />
      </Box>
    </Stack>
  );
};
