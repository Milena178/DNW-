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
        <CampaignNavigation />
      </Box>
    </Stack>
  );
};
