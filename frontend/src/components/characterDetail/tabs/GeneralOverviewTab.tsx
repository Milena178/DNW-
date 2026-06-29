import { Text, Container, Divider, Image, Tooltip, Tabs, Title } from '@mantine/core';
import styles from './GeneralOverviewTab.module.css';
import hero from '../../../assets/hero-fallback.jpg';
import { ShieldChevronIcon, StarIcon, UsersThreeIcon } from '@phosphor-icons/react';
import { CharacterAbilitiesTable, type AbilitiesType } from '../CharacterAttributesTable';

import { GeneralTabTemp } from './GeneralTabTemp';
import { CraftTabTemp } from './CraftTabTemp';
import { InventoryTabTemp } from './inventory/InventoryTabTemp';
import { TalentsTabTemp } from './TalentsTabTemp';

import { StyledCard } from '../../global/styledCard/StyledCard';
import { BasicStatPopover } from '../../global/statsPopover/BasicStatPopover';
import type { CharacterWithBasicStatsType } from '../../../api/character';
import { StyledDivider } from '../../global/styledDivider/StyledDivider';

type GeneralOverviewTabProps = {
  character: CharacterWithBasicStatsType;
  abilities: AbilitiesType;
};

export const GeneralOverviewTab = ({ character, abilities }: GeneralOverviewTabProps) => {
  if (character == null) return null;
  const { basicStats } = character;

  return (
    <>
      <div className={styles['character-name-wrapper']}>
        <div style={{ width: '100%', marginLeft: '2rem' }}>
          <StyledDivider />
          <Title
            order={2}
            style={{
              fontFamily: 'var(--mantine-font-family-headings)',
              margin: '1rem',
            }}
          >
            {character.name}
          </Title>
          <StyledDivider />
        </div>
      </div>

      <section className={styles['overview-wrapper']}>
        <div className={styles['left-panel']}>
          <Container
            className={styles['image-wrapper']}
            p='md'
          >
            <StyledCard>
              <Image
                src={hero}
                alt={character.name}
                fit='contain'
              />
            </StyledCard>

            <div className={styles['floating-stats']}>
              <Tooltip label={`Charakterlevel ${character.level}`}>
                <StyledCard
                  variant='simple'
                  shadow='xl'
                  className={styles['floating-card']}
                >
                  <StarIcon />
                  <Text
                    size='xl'
                    fw='bold'
                  >
                    {character.level}
                  </Text>
                </StyledCard>
              </Tooltip>

              <Tooltip
                label={`Sozialer Status ${basicStats.socialStatusRank} (${basicStats.socialStatusPoints})`}
              >
                <StyledCard
                  variant='simple'
                  shadow='xl'
                  className={styles['floating-card']}
                >
                  <UsersThreeIcon />
                  <Text
                    size='xl'
                    fw='bold'
                  >
                    {basicStats.socialStatusPoints}
                  </Text>
                </StyledCard>
              </Tooltip>

              <Tooltip label={`Abenteurerrang ${character.adventureRank}`}>
                <StyledCard
                  variant='simple'
                  shadow='xl'
                  className={styles['floating-card']}
                >
                  <ShieldChevronIcon />
                  <Text
                    size='xl'
                    fw='bold'
                  >
                    {character.adventureRank ?? '-'}
                  </Text>
                </StyledCard>
              </Tooltip>
            </div>
          </Container>

          <StyledCard variant='simple'>
            <BasicStatPopover
              statType='health'
              characterId={character.id}
              totalValue={basicStats.healthTotal}
              initialValue={basicStats.healthCurrently}
            />
            <BasicStatPopover
              statType='mana'
              characterId={character.id}
              totalValue={basicStats.manaTotal}
              initialValue={basicStats.manaCurrently}
            />
            <BasicStatPopover
              statType='focus'
              characterId={character.id}
              totalValue={basicStats.focusTotal}
              initialValue={basicStats.focusCurrently}
            />
            <BasicStatPopover
              statType='anger'
              characterId={character.id}
              totalValue={basicStats.angerTotal}
              initialValue={basicStats.angerCurrently}
            />
          </StyledCard>
        </div>

        <Divider
          mx='xl'
          size='sm'
          h='100%'
          orientation='vertical'
          color='var(--mantine-color-navy-9)'
        />

        <div className={styles['right-panel']}>
          <Tabs
            variant='default'
            defaultValue='general'
            className={styles['stats-tabs']}
          >
            <Tabs.List className={styles['stats-tabs-list']}>
              <Tabs.Tab value='general'>Allgemeines</Tabs.Tab>
              <Tabs.Tab value='abilities'>Fähigkeiten</Tabs.Tab>
              <Tabs.Tab value='talents'>Talente</Tabs.Tab>
              <Tabs.Tab value='inventory'>Inventar</Tabs.Tab>
              <Tabs.Tab value='craft'>Deine Handwerke</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value='general'>
              <GeneralTabTemp character={character} />
            </Tabs.Panel>
            <Tabs.Panel
              className={styles['character-abilities-panel']}
              value='abilities'
            >
              <CharacterAbilitiesTable
                data={abilities}
                showSearchbar
              />
            </Tabs.Panel>
            <Tabs.Panel value='talents'>
              <TalentsTabTemp />
            </Tabs.Panel>
            <Tabs.Panel value='inventory'>
              <InventoryTabTemp characterId={character.id} />
            </Tabs.Panel>
            <Tabs.Panel value='craft'>
              <CraftTabTemp />
            </Tabs.Panel>
          </Tabs>
        </div>
      </section>
    </>
  );
};
