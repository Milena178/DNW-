import { useQuery } from '@tanstack/react-query';
import campaignImage from '../../assets/campaign-fallback.jpg';
import { useNavigate } from 'react-router';
import { fetchAllCampaigns } from '../../api/campaigns';
import { Text, Box, Card, Loader } from '@mantine/core';

export const CampaignsOverviewPage = () => {
  const navigate = useNavigate();
  const { data, isLoading } = useQuery({
    queryKey: ['allCampaigns'],
    queryFn: () => fetchAllCampaigns(),
  });

  if (isLoading) return <Loader />;
  if (!data) return <div>NO DATA FOUND :(</div>;

  return (
    <section
      style={{
        width: '100%',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '1.5rem',
        paddingTop: '5rem',
      }}
    >
      {data.map(campaign => (
        <Card
          key={`campaign-card-${campaign.id}`}
          style={{ width: 'calc(50% - 2rem)', cursor: 'pointer' }}
          shadow='sm'
          padding='sm'
          withBorder
          orientation='horizontal'
          component='button'
          onClick={() => navigate(`/campaign/${campaign.id}`)}
        >
          <Card.Section>
            <img
              src={campaignImage}
              alt=''
              style={{
                width: '300px',
                height: '100%',
                objectFit: 'cover',
                borderRadius: '8px',
              }}
            />
          </Card.Section>

          <Card.Section
            inheritPadding
            px='md'
          >
            <Text
              fw='bold'
              size='1.25rem'
            >
              {campaign.title}
            </Text>
            <Box
              w={200}
              mt='xs'
            >
              <Text lineClamp={4}>{campaign.description}</Text>
            </Box>
          </Card.Section>
        </Card>
      ))}
    </section>
  );
};
