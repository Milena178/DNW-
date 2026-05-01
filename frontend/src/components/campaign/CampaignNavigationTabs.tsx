import { useParams, useNavigate, useLocation } from 'react-router';
import { Tabs } from '@mantine/core';

export function CampaignNavigation() {
  //Add Tabs here
  const CAMPAIGN_TABS = [
    { value: 'overview', label: 'Überblick' },
    { value: 'character', label: 'Mein Charakter' },
  ];

  const { id } = useParams();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const lastSegment = pathname.split('/').pop() ?? '';
  const validValues = CAMPAIGN_TABS.map(t => t.value);
  const activeTab = validValues.includes(lastSegment) ? lastSegment : 'overview';

  const handleTabChange = (value: string | null) => {
    if (!value || !id) return;
    navigate(`/campaign/${id}/${value}`);
  };

  return (
    <Tabs
      value={activeTab}
      onChange={handleTabChange}
      variant='default'
    >
      <Tabs.List>
        {CAMPAIGN_TABS.map(tab => (
          <Tabs.Tab
            key={tab.value}
            value={tab.value}
          >
            {tab.label}
          </Tabs.Tab>
        ))}
      </Tabs.List>
    </Tabs>
  );
}
