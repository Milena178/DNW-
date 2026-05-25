import { Box, Stack } from '@mantine/core';
import { CampaignNavigation } from '../../components/campaign/CampaignNavigationTabs';

export const CampaignDetailPage = () => {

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
