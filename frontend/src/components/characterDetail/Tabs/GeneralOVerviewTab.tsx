import {
  Text,
  Card,
  Container,
  Divider,
  Image,
  Tooltip,
  Tabs,
  Title,
} from '@mantine/core';
import styles from './GeneralOverviewTab.module.css';
import hero from '../../../assets/hero-fallback.jpg';
import type { CharacterSelectType } from '@shared/db/schema/characters';
import { ShieldChevronIcon, StarIcon, UsersThreeIcon } from '@phosphor-icons/react';
import { CharacterAbilitiesTable, type AbilitiesType } from '../CharacterAttributesTable';
import { GeneralTabTemp } from './GeneralTabTemp';
import { InventoryTabTemp } from './InventoryTabTemp';
import { CraftTabTemp } from './CraftTabTemp';
import { StyledCard } from '../../global/styledCard/StyledCard';
import { TalentsTabTemp } from './TalentsTabTemp';
import { BasicStatPopover } from '../../global/statsPopover/BasicStatPopover';

type GeneralOverviewTabProps = {
  character: CharacterSelectType;
  abilities: AbilitiesType;
};

export const GeneralOverviewTab = ({ character, abilities }: GeneralOverviewTabProps) => {
  if (character == null) return null;

  return (
    <>
      <Title
        order={2}
        style={{
          fontFamily: 'var(--mantine-font-family-headings)',
          margin: '1rem',
        }}
      >
        {character.name}
      </Title>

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
              <Tooltip label='CharakterLevel 6'>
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
                    6
                  </Text>
                </StyledCard>
              </Tooltip>

              <Tooltip label='Sozialer Status Geachteter (505)'>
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
                    505
                  </Text>
                </StyledCard>
              </Tooltip>

              <Tooltip label='Abenteurerrang A'>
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
                    A
                  </Text>
                </StyledCard>
              </Tooltip>
            </div>
          </Container>

          <StyledCard variant='simple'>
            <BasicStatPopover
              label='Leben'
              totalValue={2591}
              initialValue={2591}
            />
            <BasicStatPopover
              label='Mana'
              totalValue={201}
              initialValue={142}
            />
            <BasicStatPopover
              label='Fokus'
              totalValue={175}
              initialValue={102}
            />
            <BasicStatPopover
              label='Zorn'
              totalValue={86}
              initialValue={50}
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
            defaultValue='abilities'
            className={styles['stats-tabs']}
          >
            <Tabs.List className={styles['stats-tabs-list']}>
              <Tabs.Tab value='abilities'>Fähigkeiten</Tabs.Tab>
              <Tabs.Tab value='talents'>Talente</Tabs.Tab>
              <Tabs.Tab value='inventory'>Inventar</Tabs.Tab>
              <Tabs.Tab value='craft'>Handwerke</Tabs.Tab>
              <Tabs.Tab value='general'>Allgemeines</Tabs.Tab>
            </Tabs.List>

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
              <InventoryTabTemp />
            </Tabs.Panel>
            <Tabs.Panel value='craft'>
              <CraftTabTemp />
            </Tabs.Panel>
            <Tabs.Panel value='general'>
              <GeneralTabTemp character={character} />
            </Tabs.Panel>
          </Tabs>
        </div>
      </section>
    </>
  );
};
