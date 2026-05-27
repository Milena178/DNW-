import { Text, Container, Divider, Image, Tooltip, Progress, Tabs } from '@mantine/core';
import styles from './GeneralOverviewTab.module.css';
import hero from '../../../assets/hero-fallback.jpg';
import type { CharacterSelectType } from '@shared/db/schema/characters';
import { ShieldChevronIcon, StarIcon, UsersThreeIcon } from '@phosphor-icons/react';
import { CharacterAbilitiesTable } from '../CharacterAttributesTable';
import { GeneralTabTemp } from './GeneralTabTemp';
import { InventoryTabTemp } from './InventoryTabTemp';
import { CraftTabTemp } from './CraftTabTemp';
import { StyledCard } from '../../global/styledCard/StyledCard';

type GeneralOverviewTabProps = {
  character: CharacterSelectType;
};

export const GeneralOverviewTab = ({ character }: GeneralOverviewTabProps) => {
  return (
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
          <Tooltip label='2310 / 2591'>
            <Text
              fw='bold'
              ta='left'
              pt='xs'
            >
              Leben
            </Text>
          </Tooltip>
          <Progress value={(2310 / 2591) * 100} />

          <Tooltip label='142 / 201'>
            <Text
              fw='bold'
              ta='left'
              pt='xs'
            >
              Mana
            </Text>
          </Tooltip>
          <Progress value={(142 / 201) * 100} />

          <Tooltip label='120 / 153'>
            <Text
              fw='bold'
              ta='left'
              pt='xs'
            >
              Fokus
            </Text>
          </Tooltip>
          <Progress value={(120 / 153) * 100} />

          <Tooltip label='12 / 86'>
            <Text
              fw='bold'
              ta='left'
              pt='xs'
            >
              Zorn
            </Text>
          </Tooltip>
          <Progress value={(12 / 86) * 100} />
        </StyledCard>
      </div>

      <Divider
        mx='xl'
        size='sm'
        h='100%'
        orientation='vertical'
        color='var(--mantine-color-navy-9)'
      />

      <StyledCard>
        <Tabs
          defaultValue='abilities'
          className={styles['stats-tabs']}
        >
          <Tabs.List className={styles['stats-tabs-list']}>
            <Tabs.Tab value='abilities'>Fähigkeiten</Tabs.Tab>
            <Tabs.Tab value='talents'>Talente</Tabs.Tab>
            <Tabs.Tab value='inventory'>Inventar</Tabs.Tab>
            <Tabs.Tab value='craft'>Deine Handwerke</Tabs.Tab>
            <Tabs.Tab value='general'>Allgemeines</Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel
            className={styles['character-abilities-panel']}
            value='abilities'
          >
            <CharacterAbilitiesTable />
          </Tabs.Panel>
          <Tabs.Panel value='talents'>EMPTY</Tabs.Panel>
          <Tabs.Panel value='inventory'>
            <InventoryTabTemp />
          </Tabs.Panel>
          <Tabs.Panel value='craft'>
            <CraftTabTemp />
          </Tabs.Panel>
          <Tabs.Panel value='general'>
            <GeneralTabTemp />
          </Tabs.Panel>
        </Tabs>
      </StyledCard>
    </section>
  );
};
