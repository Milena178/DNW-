import { useParams, useNavigate, useLocation } from 'react-router';
import { Tabs, Scroller } from '@mantine/core';

export function CampaignNavigation() {
  //Add Tabs here
  const CAMPAIGN_TABS = [
    { value: 'overview', label: 'Überblick' },
    { value: 'character', label: 'Mein Charakter' },
    { value: 'npcs', label: 'NPCs' },
    { value: 'creatures', label: 'Kreaturen' },
    { value: 'material', label: 'Materialien' },
    { value: 'crafting', label: 'Handwerke' },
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
    <Scroller
      styles={{
        root: {
          width: '100%',
        },
        content: {
          width: '100%',
        },
      }}
    >
      <Tabs
        value={activeTab}
        onChange={handleTabChange}
        variant='default'
        styles={{
          root: {
            width: '100%',
          },
          list: {
            flexWrap: 'nowrap',
            minWidth: '100%',
          },
        }}
      >
        <Tabs.List grow>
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
    </Scroller>
  );
}
