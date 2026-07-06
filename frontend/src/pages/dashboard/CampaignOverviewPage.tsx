import { useDisclosure } from '@mantine/hooks';
import {
  fetchAllCampaigns,
  deleteCampaign,
  leaveCampaign,
  patchArchiveStatus,
} from '../../api/campaigns';
import { JoinCampaignModal } from '../../components/dashboard/JoinCampaignModal';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '../../components/global/button/Button';
import { useNavigate } from 'react-router';
import { Box, Loader, Text, Title } from '@mantine/core';
import styles from './CampaignOverviewPage.module.css';
import { CampaignCard } from '../../components/campaign/CampaignCard';

type CampaignSection = {
  key: 'dm' | 'player';
  title: string;
  showTitle: boolean;
  campaigns: NonNullable<Awaited<ReturnType<typeof fetchAllCampaigns>>>;
  isDM: boolean;
};

export const CampaignOverviewPage = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['allCampaigns'],
    queryFn: () => fetchAllCampaigns(),
  });

  const navigate = useNavigate();
  const [opened, { open, close }] = useDisclosure(false);

  const queryClient = useQueryClient();
  const archiveMutation = useMutation({
    mutationFn: (id: number) => patchArchiveStatus(id, true),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['allCampaigns'] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteCampaign(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allCampaigns'] });
    },
  });

  const leaveMutation = useMutation({
    mutationFn: (id: number) => leaveCampaign(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allCampaigns'] });
      queryClient.invalidateQueries({ queryKey: ['archivedCampaigns'] });
    },
  });

  const actionButton = (
    <div className={styles.actionButton}>
      <Button
        variant='filled'
        onClick={() => navigate('/campaign/create')}
      >
        Neue Kampagne erstellen
      </Button>
      <Button
        onClick={open}
        variant='filled'
      >
        Einer Kampagne beitreten
      </Button>
    </div>
  );

  if (isLoading) {
    return (
      <Box className={styles.emptyState}>
        <Loader />
      </Box>
    );
  }

  if (!data || data.length === 0) {
    return (
      <Box className={styles.emptyState}>
        <Title order={2}>Keine Kampagnen gefunden</Title>
        <Text
          c='var(--mantine-color-gold-6)'
          mb='md'
        >
          Erstelle eine neue Kampagne oder tritt einer bestehenden Kampagne bei.
        </Text>
        {actionButton}
        <JoinCampaignModal
          opened={opened}
          onClose={close}
        />
      </Box>
    );
  }

  const dmCampaigns = data.filter(c => c.userRole === 'dm');
  const playerCampaigns = data.filter(c => c.userRole === 'player');

  const hasDmCampaigns = dmCampaigns.length > 0;
  const hasPlayerCampaigns = playerCampaigns.length > 0;
  const dualView = hasDmCampaigns && hasPlayerCampaigns;

  const sections: CampaignSection[] = [];

  if (hasDmCampaigns) {
    sections.push({
      key: 'dm',
      title: 'Hier bist du Dungeon-Master',
      showTitle: true,
      campaigns: dmCampaigns,
      isDM: true,
    });
  }

  if (hasPlayerCampaigns) {
    sections.push({
      key: 'player',
      title: 'Hier bist du Spieler',
      showTitle: true,
      campaigns: playerCampaigns,
      isDM: false,
    });
  }

  return (
    <Box className={styles.page}>
      <Title
        order={1}
        className={styles.pageTitle}
      >
        Deine Kampagnen
      </Title>

      {actionButton}

      <div
        className={`${styles.sections} ${dualView ? styles.sectionsDual : styles.sectionsSingle}`}
      >
        {sections.map(section => (
          <section
            key={section.key}
            className={`${styles.section} ${section.campaigns.length === 1 ? styles.singleCampaignSection : ''}`}
          >
            {section.showTitle ? (
              <Title
                order={2}
                className={styles.sectionTitle}
              >
                {section.title}
              </Title>
            ) : null}

            <CampaignCard
              campaigns={section.campaigns}
              isDM={section.isDM}
              onArchive={id => archiveMutation.mutate(id)}
              onDelete={section.isDM ? id => deleteMutation.mutate(id) : undefined}
              onLeave={!section.isDM ? id => leaveMutation.mutate(id) : undefined}
            />
          </section>
        ))}
      </div>

      <JoinCampaignModal
        opened={opened}
        onClose={close}
      />
    </Box>
  );
};
