import { useParams, useNavigate } from 'react-router';
import { Tabs } from '@mantine/core';
import { useEffect, useState } from 'react';
import { CharacterDetailView } from '../characterDetail/CharacterDetailView';
import { PlayerCampaignDetailTab } from '../campaignDetail/PlayerCampaignDetailTab';
import { DMCampaignDetailTab } from '../campaignDetail/DMCampaignDetailTab';
import { useQuery } from '@tanstack/react-query';
import { fetchCamapignById } from '../../api/campaigns';
import styles from './CampaignNavigation.module.css';
import { NpcOverview } from '../npc/NpcOverviewTemp';
import { MaterialTabTemp } from '../material/MaterialTabTemp';
import { MyCreatureTabTemp } from '../creatures/MyCreatureTabTemp';
import { useSession } from '../../api/authClient';
import { AllCharactersTab } from '../campaignDetail/AllCharactersTab';

type TabsType =
  | 'overview'
  | 'character'
  | 'npcs'
  | 'creatures'
  | 'material'
  | 'all-characters'
  | 'all-creatures';

const isTabsType = (value: unknown): value is TabsType => {
  return (
    typeof value === 'string' &&
    (value === 'overview' ||
      value === 'character' ||
      value === 'npcs' ||
      value === 'creatures' ||
      value === 'material' ||
      value === 'all-characters' ||
      value === 'all-creatures')
  );
};

const PLAYER_CAMPAIGN_TABS: Array<{ value: TabsType; label: string }> = [
  { value: 'overview', label: 'Überblick' },
  { value: 'character', label: 'Mein Charakter' },
  { value: 'npcs', label: 'NPCs' },
  { value: 'creatures', label: 'Meine Kreaturen' },
  { value: 'material', label: 'Materialien' },
];

const DM_CAMPAIGN_TABS: Array<{ value: TabsType; label: string }> = [
  { value: 'overview', label: 'Überblick' },
  { value: 'all-characters', label: 'Alle Charaktere' },
  { value: 'npcs', label: 'NPCs' },
  { value: 'all-creatures', label: 'Alle Kreaturen' },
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
    queryKey: ['campaign', Number(id)],
    queryFn: () => fetchCamapignById(id),
  });

  const isDM = data?.userRole === 'dm';
  const activeTabsList = isDM ? DM_CAMPAIGN_TABS : PLAYER_CAMPAIGN_TABS;

  useEffect(() => {
    if (tab && activeTabsList.some(t => t.value === tab)) {
      setActiveTab(tab as TabsType);
    } else if (data) {
      setActiveTab('overview');
      navigate(`/campaign/${id}/overview`, { replace: true });
    }
  }, [tab, data, activeTabsList, navigate, id]);

  const handleTabChange = (value: TabsType) => {
    setActiveTab(value);
    navigate(`/campaign/${id}/${value}`, { replace: true });
  };

  const getPanel = (value: TabsType) => {
    if (!data) return null;
    switch (value) {
      case 'overview':
        return isDM ? (
          <DMCampaignDetailTab campaign={data} />
        ) : (
          <PlayerCampaignDetailTab campaign={data} />
        );
      // DM-SPEZIFISCH
      case 'all-characters':
        return (
          <AllCharactersTab
            campaignId={Number(id)}
            onCharacterClick={character => {
              navigate(`/character/detail/${character.id}`);
            }}
          />
        );
      case 'all-creatures':
        return <div>Platzhalter: Alle Kreaturen</div>; // <AllCreaturesTab />

      // SPIELER-SPEZIFISCH
      case 'character':
        return (
          <CharacterDetailView
            mode='player'
            campaignId={id}
            playerId={session?.user?.id ?? ''}
          />
        ); // here we need to fetch the character for loggedIn user
      case 'creatures':
        return <MyCreatureTabTemp />;
      // FÜR BEIDE ?
      case 'npcs':
        return <NpcOverview />;
      case 'material':
        return <MaterialTabTemp />;
      default:
        return <div>EMPTY</div>;
    }
  };

  if (isLoading) {
    return <div>Lade Kampagnen-Daten...</div>;
  }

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
            {activeTabsList.map(tab => (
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
        {activeTabsList.map(tab => (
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
