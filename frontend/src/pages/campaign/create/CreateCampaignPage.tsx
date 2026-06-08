import { Center } from '@mantine/core';
import { CreateCampaignForm } from '../../../components/campaign/create/CreateCampaignForm';

export const CreateCampaignPage = () => {
  return (
    <Center
      style={{ minHeight: '80vh' }}
      p='md'
    >
      <div style={{ width: '100%', maxWidth: '800px' }}>
        <CreateCampaignForm />
      </div>
    </Center>
  );
};
