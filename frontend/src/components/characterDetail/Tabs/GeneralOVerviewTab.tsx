import {
  Text,
  Card,
  Container,
  Divider,
  Image,
  Tooltip,
  Progress,
  Tabs,
} from '@mantine/core';
import styles from './GeneralOverviewTab.module.css';
import hero from '../../../assets/hero-fallback.jpg';
import type { CharacterSelectType } from '@shared/db/schema/characters';
import { ShieldChevronIcon, StarIcon, UsersThreeIcon } from '@phosphor-icons/react';
import { CharacterAbilitiesTable, type AbilitiesType } from '../CharacterAttributesTable';
import { GeneralTabTemp } from './GeneralTabTemp';
import { InventoryTabTemp } from './InventoryTabTemp';
import { CraftTabTemp } from './CraftTabTemp';
import type { CharacterAbilitiesSelectType } from '@shared/index';

const ABILITIES_MOCK: AbilitiesType = [
  {
    name: 'Willenskraft',
    stats: { start: 43, increase: 30, temporary: 3 },
    subAbilities: [
      { name: 'Ausdauer', stats: { start: 76, increase: 14 } },
      { name: 'Körperbeherrschung', stats: { start: 76 } },
      { name: 'Besonnenheit', stats: { start: 76, increase: 4 } },
      { name: 'Zähmen', stats: { start: 76, increase: 30 } },
    ],
  },
  {
    name: 'Intelligenz',
    stats: { start: 44, increase: 26, temporary: 3 },
    subAbilities: [
      { name: 'Sprachkunde', stats: { start: 73 } },
      { name: 'Wissen (Tiere)', stats: { start: 73, increase: 10 } },
      { name: 'Wissen (Koch)', stats: { start: 73, increase: 30 } },
      { name: 'Naturkunde', stats: { start: 73, increase: 10 } },
    ],
  },
  {
    name: 'Charisma',
    stats: { start: 33, increase: 17, temporary: 3 },
    subAbilities: [
      { name: 'Feilschen', stats: { start: 53 } },
      { name: 'Tiere pflegen', stats: { start: 53, increase: 30 } },
      { name: 'Verführen', stats: { start: 63 } },
      { name: 'Singen', stats: { start: 53 } },
      { name: 'Anführen', stats: { start: 53 } },
      { name: 'Tauschen', stats: { start: 53 } },
    ],
  },
  {
    name: 'Initiave',
    stats: { start: 50, increase: 30, temporary: 3 },
    subAbilities: [
      { name: 'Schätzen', stats: { start: 83 } },
      { name: 'Orientierung', stats: { start: 93 } },
      { name: 'Spurenlesen', stats: { start: 83 } },
      { name: 'Wahrnehmung', stats: { start: 93, increase: 20 } },
    ],
  },
  {
    name: 'Geschick',
    stats: { start: 46, increase: 38, temporary: 3 },
    subAbilities: [
      { name: 'Handwerk (Rüstungsschmied)', stats: { start: 87, increase: 15 } },
      { name: 'Handwerk (Kochen)', stats: { start: 87, increase: 31 } },
      { name: 'Segeln', stats: { start: 89, increase: 4 } },
      { name: 'Musizieren (Flöte)', stats: { start: 87, increase: 20 } },
      { name: 'Reiten', stats: { start: 87, increase: 20 } },
    ],
  },
  {
    name: 'Stärke',
    stats: { start: 36, increase: 17, temporary: 3 },
    subAbilities: [
      { name: 'Einschüchtern', stats: { start: 56, increase: 1 } },
      { name: 'Foltern', stats: { start: 56, increase: 1 } },
    ],
  },
  {
    name: 'Widerstand',
    stats: { start: 35, increase: 30, temporary: 3 },
    subAbilities: [
      { name: 'Überleben', stats: { start: 68, increase: 32 } },
      { name: 'Zechen', stats: { start: 68 } },
    ],
  },
  {
    name: 'Gewandtheit',
    stats: { start: 53, increase: 45, temporary: 18 },
    subAbilities: [
      { name: 'Tanzen', stats: { start: 116 } },
      { name: 'Klettern', stats: { start: 116, increase: 15 } },
      { name: 'Ausweichen', stats: { start: 116, increase: 39 } },
      { name: 'Schleichen', stats: { start: 116, increase: 34 } },
    ],
  },
  {
    name: 'Ballistische Fähigkeiten',
    stats: { start: 58, increase: 40, temporary: 3 },
    subAbilities: [
      { name: 'Fernkampf (Kompositbogen)', stats: { start: 121, increase: 50 } },
      { name: 'Werfen', stats: { start: 101 } },
    ],
  },
  {
    name: 'Kampfgeschick',
    stats: { start: 25, temporary: 3 },
    subAbilities: [{ name: 'Freihand', stats: { start: 28 } }],
  },
  {
    name: 'Magie wirken',
    stats: { start: 44, increase: 35, temporary: 3 },
    subAbilities: [
      { name: 'Magiegespür', stats: { start: 82, increase: 1 } },
      { name: 'Magie wirken (Bestien)', stats: { start: 82, increase: 40 } },
    ],
  },
];

type GeneralOverviewTabProps = {
  character: CharacterSelectType;
  abilities: CharacterAbilitiesSelectType | null;
};

export const GeneralOverviewTab = ({ character }: GeneralOverviewTabProps) => {
  if (character == null) return null;

  // console.log('abilities', abilities);

  return (
    <section className={styles['overview-wrapper']}>
      <div className={styles['left-panel']}>
        <Container
          className={styles['image-wrapper']}
          p='md'
        >
          <Image
            src={hero}
            alt={character.name}
            fit='contain'
          />

          <div className={styles['floating-stats']}>
            <Tooltip label='CharakterLevel 6'>
              <Card
                className={styles['floating-card']}
                shadow='xl'
              >
                <StarIcon />
                <Text
                  size='xl'
                  fw='bold'
                >
                  6
                </Text>
              </Card>
            </Tooltip>

            <Tooltip label='Sozialer Status Geachteter (505)'>
              <Card
                className={styles['floating-card']}
                shadow='xl'
              >
                <UsersThreeIcon />
                <Text
                  size='xl'
                  fw='bold'
                >
                  505
                </Text>
              </Card>
            </Tooltip>

            <Tooltip label='Abenteurerrang A'>
              <Card
                className={styles['floating-card']}
                shadow='xl'
              >
                <ShieldChevronIcon />
                <Text
                  size='xl'
                  fw='bold'
                >
                  A
                </Text>
              </Card>
            </Tooltip>
          </div>
        </Container>

        <Card className={styles['basic-stats-card']}>
          <Tooltip label='2310 / 2591'>
            <Text
              fw='bold'
              ta='left'
            >
              Leben
            </Text>
          </Tooltip>
          <Progress value={(2310 / 2591) * 100} />

          <Tooltip label='142 / 201'>
            <Text
              fw='bold'
              ta='left'
            >
              Mana
            </Text>
          </Tooltip>
          <Progress value={(142 / 201) * 100} />

          <Tooltip label='120 / 153'>
            <Text
              fw='bold'
              ta='left'
            >
              Fokus
            </Text>
          </Tooltip>
          <Progress value={(120 / 153) * 100} />

          <Tooltip label='12 / 86'>
            <Text
              fw='bold'
              ta='left'
            >
              Zorn
            </Text>
          </Tooltip>
          <Progress value={(12 / 86) * 100} />
        </Card>
      </div>

      <Divider
        mx='xl'
        size='sm'
        h='100%'
        orientation='vertical'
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
            <Tabs.Tab value='craft'>Deine Handwerke</Tabs.Tab>
            <Tabs.Tab value='general'>Allgemeines</Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel
            className={styles['character-abilities-panel']}
            value='abilities'
          >
            <CharacterAbilitiesTable
              data={ABILITIES_MOCK}
              showSearchbar
            />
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
      </div>
    </section>
  );
};
