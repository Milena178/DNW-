import { useParams, useNavigate } from 'react-router';
import { Tabs } from '@mantine/core';
import { useEffect, useState } from 'react';
import { CharacterDetailView } from '../characterDetail/CharacterDetailView';
import { CampaignDetailTab } from '../campaignDetail/CampaignDetailTab';
import { useQuery } from '@tanstack/react-query';
import { fetchCamapignById } from '../../api/campaigns';
import styles from './CampaignNavigation.module.css';
import { NpcOverview } from '../npc/NpcOverviewTemp';
import { MaterialTabTemp } from '../material/MaterialTabTemp';
import { MyCreatureTabTemp } from '../creatures/MyCreatureTabTemp';
import { useSession } from '../../api/authClient';

type TabsType = 'overview' | 'character' | 'npcs' | 'creatures' | 'material';

const isTabsType = (value: unknown): value is TabsType => {
  return (
    typeof value === 'string' &&
    (value === 'overview' ||
      value === 'character' ||
      value === 'npcs' ||
      value === 'creatures' ||
      value === 'material')
  );
};

const CAMPAIGN_TABS: Array<{ value: TabsType; label: string }> = [
  { value: 'overview', label: 'Überblick' },
  { value: 'character', label: 'Mein Charakter' },
  { value: 'npcs', label: 'NPCs' },
  { value: 'creatures', label: 'Meine Kreaturen' },
  { value: 'material', label: 'Materialien' },
];

export function CampaignNavigation() {
  const { id, tab } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabsType>(
    (tab as TabsType | undefined) ?? 'overview'
  );

  const { data: session } = useSession();

  const { data, isLoading } = useQuery({
    queryKey: ['campaing-detail', id],
    queryFn: () => fetchCamapignById(id),
  });

  useEffect(() => {
    if (tab && isTabsType(tab)) {
      setActiveTab(tab);
    }
  }, [tab]);

  const handleTabChange = (value: TabsType) => {
    setActiveTab(value);
    navigate(`/campaign/${id}/${value}`, { replace: true });
  };

  const getPanel = (value: TabsType) => {
    switch (value) {
      case 'overview':
        return data ? <CampaignDetailTab campaign={data} /> : null;
      case 'character':
        return (
          <CharacterDetailView
            campaignId={id}
            playerName={session?.user?.name ?? ''}
          />
        ); // here we need to fetch the character for loggedIn user
      case 'npcs':
        return <NpcOverview />;
      case 'material':
        return <MaterialTabTemp />;
      case 'creatures':
        return <MyCreatureTabTemp />;
      default:
        return <div>EMPTY</div>;
    }
  };

  if (!isLoading && !data) return <div>ERROR</div>;

  return (
    <>
      <div className={styles.stickyNav}>
        <Tabs
          value={activeTab}
          onChange={value => {
            if (isTabsType(value)) handleTabChange(value);
          }}
          variant='default'
          classNames={{
            list: styles.tabsList,
            tab: styles.tab,
          }}
        >
          <Tabs.List grow>
            {CAMPAIGN_TABS.map(tab => (
              <Tabs.Tab
                key={`tab-${tab.value}`}
                value={tab.value}
              >
                {tab.label}
              </Tabs.Tab>
            ))}
          </Tabs.List>
        </Tabs>
      </div>

      <div className={styles.stickyNavPlaceholder} />

      <Tabs value={activeTab}>
        {CAMPAIGN_TABS.map(tab => (
          <Tabs.Panel
            key={`panel-${tab.value}`}
            value={tab.value}
          >
            {getPanel(tab.value)}
          </Tabs.Panel>
        ))}
      </Tabs>
    </>
  );
}
