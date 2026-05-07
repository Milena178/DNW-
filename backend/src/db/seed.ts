import { db } from './index';
import {
  AbilityConditionTypeEnumType,
  AbilityTypeEnumType,
  LanguageEnumType,
  MainAbilitiesEnumType,
  OccupationEnumType,
  RaceEnumType,
  ReligionEnumType,
  SexEnumType,
} from '@shared/db/schema/enums';
import { env } from '../utils/env';
import {
  abilities,
  AbilitiesSelectType,
  abilityRequirements,
  AbilityRequirementsSelectType,
  campaigns,
  CampaignSelectType,
  characterAbilities,
  characters,
  CharacterSelectType,
  charactersToCampaigns,
} from '@shared/index';

const seedCampaigns = async () => {
  console.log('🌱 Seeding campaigns...');

  const campaignsData = [
    { title: 'The Lost City', description: 'A mysterious city hidden in the jungle' },
    { title: "Dragon's Lair", description: 'Quest to defeat the ancient dragon' },
    { title: 'Shadow Realm', description: 'Escape from the realm of shadows' },
    {
      title: 'The Shattered Crown',
      description:
        'A kingdom’s magical crown has broken into seven pieces scattered across dangerous territories. Each fragment grants temporary power but also corrupts its holder. Players must collect the pieces while resisting the crown’s influence, and deciding whether to restore it or destroy it forever.',
    },
    {
      title: "The God's tournament",
      description:
        'Deities from different pantheons select mortal champions for a competition that determines divine hierarchy for the next thousand years. Players represent their chosen god in challenges that test combat, wisdom, and moral character. Alliances form and break. Betrayal lurks everywhere.',
    },
  ];

  const insertedCampaigns = await db.insert(campaigns).values(campaignsData).returning();
  console.log(`✓ Inserted ${insertedCampaigns.length} campaigns`);

  return insertedCampaigns as CampaignSelectType[];
};

const seedCharacters = async () => {
  console.log('🌱 Seeding characters...');

  const charactersData = [
    {
      name: 'Aragorn',
      level: 10,
      player: 'Alice',
      sex: 'male' as SexEnumType,
      age: 35,
      height: 185,
      relativeAge: 35,
      religion: 'none' as ReligionEnumType,
      languages: ['common'] as LanguageEnumType[],
      birthDate: new Date('1990-01-01').toISOString(),
      ageStrength: 1,
      race: 'human' as RaceEnumType,
      occupation: 'none' as OccupationEnumType,
    },
    {
      name: 'Legolas',
      level: 9,
      player: 'Bob',
      sex: 'male' as SexEnumType,
      age: 28,
      height: 170,
      maritalStatus: 'unknown',
      relativeAge: 1000,
      religion: 'none' as ReligionEnumType,
      languages: ['common', 'elvish'] as LanguageEnumType[],
      birthDate: new Date('1995-05-15').toISOString(),
      ageStrength: 1,
      race: 'high elf' as RaceEnumType,
      occupation: 'none' as OccupationEnumType,
    },
    {
      name: 'Gimli',
      level: 9,
      player: 'Charlie',
      sex: 'male' as SexEnumType,
      age: 142,
      relativeAge: 50,
      maritalStatus: 'single',
      religion: 'none' as ReligionEnumType,
      languages: ['common', 'dwarvish'] as LanguageEnumType[],
      birthDate: new Date('1880-03-22').toISOString(),
      ageStrength: 1,
      race: 'dwarf' as RaceEnumType,
      occupation: 'none' as OccupationEnumType,
    },
    {
      name: 'Drannu',
      level: 12,
      player: 'Donald',
      sex: 'female' as SexEnumType,
      age: 125,
      height: 85,
      relativeAge: 32,
      religion: 'none' as ReligionEnumType,
      languages: ['common', 'goblin'] as LanguageEnumType[],
      birthDate: new Date('1720-12-03').toISOString(),
      ageStrength: 1,
      race: 'eulerich' as RaceEnumType,
      occupation: 'cook' as OccupationEnumType,
    },
    {
      name: 'Pozer Soz',
      level: 1,
      player: 'Peter',
      sex: 'male' as SexEnumType,
      age: 12,
      height: 203,
      relativeAge: 40,
      religion: 'none' as ReligionEnumType,
      languages: ['common', 'orcish'] as LanguageEnumType[],
      birthDate: new Date('1633-12-02').toISOString(),
      ageStrength: 1,
      race: 'half-orc' as RaceEnumType,
      occupation: 'alchemist' as OccupationEnumType,
    },
    {
      name: 'Karef Armstrong',
      level: 4,
      player: 'Alice',
      sex: 'male' as SexEnumType,
      age: 54,
      height: 115,
      relativeAge: 25,
      maritalStatus: 'married',
      religion: 'none' as ReligionEnumType,
      languages: ['dwarvish', 'old_dwarvish'] as LanguageEnumType[],
      birthDate: new Date('1990-01-01').toISOString(),
      ageStrength: 1,
      race: 'dwarf' as RaceEnumType,
      occupation: 'tailor' as OccupationEnumType,
    },
    {
      name: 'Pzarr',
      level: 12,
      player: 'Theresa',
      sex: 'female' as SexEnumType,
      age: 12,
      height: 215,
      relativeAge: 50,
      religion: 'none' as ReligionEnumType,
      languages: ['common'] as LanguageEnumType[],
      birthDate: new Date('1890-12-02').toISOString(),
      ageStrength: 1,
      race: 'orc-goblin' as RaceEnumType,
      occupation: 'none' as OccupationEnumType,
    },
    {
      name: 'Xanwarith',
      level: 10,
      player: 'Charlie',
      sex: 'agender' as SexEnumType,
      age: 1200,
      relativeAge: 80,
      maritalStatus: 'widow',
      religion: 'none' as ReligionEnumType,
      languages: ['common', 'elvish'] as LanguageEnumType[],
      birthDate: new Date('1730-03-12').toISOString(),
      ageStrength: 1,
      race: 'half-elf' as RaceEnumType,
      occupation: 'magician' as OccupationEnumType,
    },
    {
      name: 'Mouse Peep',
      level: 16,
      player: 'Zack',
      sex: 'agender' as SexEnumType,
      age: 22,
      relativeAge: 22,
      maritalStatus: 'unknown',
      religion: 'none' as ReligionEnumType,
      languages: ['goblin'] as LanguageEnumType[],
      birthDate: new Date('1613-03-03').toISOString(),
      ageStrength: 1,
      race: 'tiefling' as RaceEnumType,
      occupation: 'blacksmith' as OccupationEnumType,
    },
  ];

  const insertedCharacters = await db
    .insert(characters)
    .values(charactersData)
    .returning();
  console.log(`✓ Inserted ${insertedCharacters.length} characters`);

  return insertedCharacters as CharacterSelectType[];
};

const seedCharactersToCampaigns = async (
  campaignsData: CampaignSelectType[],
  charactersData: CharacterSelectType[]
) => {
  console.log('🌱 Seeding character-campaign relationships...');

  const relationships = [
    { characterId: charactersData[0].id, campaignId: campaignsData[0].id },
    { characterId: charactersData[1].id, campaignId: campaignsData[0].id },
    { characterId: charactersData[2].id, campaignId: campaignsData[0].id },
    { characterId: charactersData[3].id, campaignId: campaignsData[1].id },
    { characterId: charactersData[4].id, campaignId: campaignsData[1].id },
    { characterId: charactersData[5].id, campaignId: campaignsData[1].id },
    { characterId: charactersData[5].id, campaignId: campaignsData[2].id },
    { characterId: charactersData[6].id, campaignId: campaignsData[2].id },
    { characterId: charactersData[7].id, campaignId: campaignsData[3].id },
    { characterId: charactersData[8].id, campaignId: campaignsData[3].id },
    { characterId: charactersData[8].id, campaignId: campaignsData[4].id },
  ];

  const insertedRelationships = await db
    .insert(charactersToCampaigns)
    .values(relationships)
    .returning();

  console.log(
    `✓ Inserted ${insertedRelationships.length} character-campaign relationships`
  );
};

const seedAbilityRequirements = async () => {
  console.log('🌱 Seeding abilitiy_requirements...');

  const requirements = [
    {
      conditionType: 'level' as AbilityConditionTypeEnumType,
      minLevel: 5,
      requiredTalent: null,
      requiredAbility: null,
      requiredScore: null,
    },
    {
      conditionType: 'talent' as AbilityConditionTypeEnumType,
      minLevel: null,
      requiredTalent: 'Meditation (Mana)',
      requiredAbility: null,
      requiredScore: null,
    },
    {
      conditionType: 'abilityScore' as AbilityConditionTypeEnumType,
      minLevel: null,
      requiredTalent: null,
      requiredAbility: 'Verführen',
      requiredScore: 90,
    },
  ] as AbilityRequirementsSelectType[];

  const insertedAbilityRequirements = await db
    .insert(abilityRequirements)
    .values(requirements)
    .returning();

  console.log(`✓ Inserted ${insertedAbilityRequirements.length} ability requirements`);
  return requirements;
};

const seedAbilities = async (requirements: AbilityRequirementsSelectType[]) => {
  console.log('🌱 Seeding abilities...');

  const abilitiesData = [
    {
      name: 'Willenskraft',
      description: '...',
      abilityType: 'main' as AbilityTypeEnumType,
    },
    {
      name: 'Ausdauer',
      description: '...',
      parentAbility: 'willpower' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Körperbeherrschung',
      description: '...',
      parentAbility: 'willpower' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Besonnenheit',
      description: '...',
      parentAbility: 'willpower' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
      requirements: requirements[0].id,
    },
    {
      name: 'Zähmen',
      description: '...',
      parentAbility: 'willpower' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Meditieren',
      description: '...',
      parentAbility: 'willpower' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Intelligenz',
      description: '...',
      abilityType: 'main' as AbilityTypeEnumType,
    },
    {
      name: 'Sprachkunde',
      description: '...',
      parentAbility: 'intelligence' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Wissen (x)',
      description: '...',
      parentAbility: 'intelligence' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Naturkunde',
      description: '...',
      parentAbility: 'intelligence' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Komponieren',
      description: '...',
      parentAbility: 'intelligence' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Nachforschen',
      description: '...',
      parentAbility: 'intelligence' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Diplomatie',
      description: '...',
      parentAbility: 'intelligence' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Magieabsorption',
      description: '...',
      parentAbility: 'intelligence' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Taktik',
      description: '...',
      parentAbility: 'intelligence' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Charisma',
      description: '...',
      abilityType: 'main' as AbilityTypeEnumType,
    },
    {
      name: 'Feilschen',
      description: '...',
      parentAbility: 'charisma' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Verführen',
      description: '...',
      parentAbility: 'charisma' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Singen',
      description: '...',
      parentAbility: 'charisma' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Anführen',
      description: '...',
      parentAbility: 'charisma' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Täuschen',
      description: '...',
      parentAbility: 'charisma' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Unterhalten',
      description: '...',
      parentAbility: 'charisma' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Beten (x)',
      description: '...',
      parentAbility: 'charisma' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Tiere pflegen',
      description: '...',
      parentAbility: 'charisma' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Schauspielen',
      description: '...',
      parentAbility: 'charisma' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Initiative',
      description: '...',
      abilityType: 'main' as AbilityTypeEnumType,
    },
    {
      name: 'Schätzen',
      description: '...',
      parentAbility: 'initiative' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Orientierung',
      description: '...',
      parentAbility: 'initiative' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Wahrnehmung',
      description: '...',
      parentAbility: 'initiative' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Intiution',
      description: '...',
      parentAbility: 'initiative' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Spuren lesen',
      description: '...',
      parentAbility: 'initiative' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Geschick',
      description: '...',
      abilityType: 'main' as AbilityTypeEnumType,
    },
    {
      name: 'Kochen',
      description: '...',
      parentAbility: 'dexterity' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Kunst',
      description: '...',
      parentAbility: 'dexterity' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Schloss knacken',
      description: '...',
      parentAbility: 'dexterity' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Stehlen',
      description: '...',
      parentAbility: 'dexterity' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Verarzten',
      description: '...',
      parentAbility: 'dexterity' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Angeln',
      description: '...',
      parentAbility: 'dexterity' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Segeln',
      description: '...',
      parentAbility: 'dexterity' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Dressieren',
      description: '...',
      parentAbility: 'dexterity' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Musizieren (x)',
      description: '...',
      parentAbility: 'dexterity' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Reiten (x)',
      description: '...',
      parentAbility: 'dexterity' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Handwerk (x)',
      description: '...',
      parentAbility: 'dexterity' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Stärke',
      description: '...',
      abilityType: 'main' as AbilityTypeEnumType,
    },
    {
      name: 'Einschüchtern',
      description: '...',
      parentAbility: 'strength' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Foltern',
      description: '...',
      parentAbility: 'strength' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Meditieren (Zorn)',
      description: '...',
      parentAbility: 'strength' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Widerstand',
      description: '...',
      abilityType: 'main' as AbilityTypeEnumType,
    },
    {
      name: 'Überleben',
      description: '...',
      parentAbility: 'resistance' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Zechen',
      description: '...',
      parentAbility: 'resistance' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Magieresistenz',
      description: '...',
      parentAbility: 'resistance' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Gewandtheit',
      description: '...',
      abilityType: 'main' as AbilityTypeEnumType,
    },
    {
      name: 'Tanzen',
      description: '...',
      parentAbility: 'agility' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Klettern',
      description: '...',
      parentAbility: 'agility' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Ausweichen',
      description: '...',
      parentAbility: 'agility' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Schleichen',
      description: '...',
      parentAbility: 'agility' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Schwimmen',
      description: '...',
      parentAbility: 'agility' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Artistik',
      description: '...',
      parentAbility: 'agility' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Meditieren (Fokus)',
      description: '...',
      parentAbility: 'agility' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Ballistische Fähigkeiten',
      description: '...',
      abilityType: 'main' as AbilityTypeEnumType,
    },
    {
      name: 'Werfen',
      description: '...',
      parentAbility: 'ballistic skills' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Fernkampf (x)',
      description: '...',
      parentAbility: 'ballistic skills' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Werfen (x)',
      description: '...',
      parentAbility: 'ballistic skills' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Kampfgeschick',
      description: '...',
      abilityType: 'main' as AbilityTypeEnumType,
    },
    {
      name: 'Freihand',
      description: '...',
      parentAbility: 'combat skills' as MainAbilitiesEnumType,
      abilityType: 'standard' as AbilityTypeEnumType,
    },
    {
      name: 'Kontern',
      description: '...',
      parentAbility: 'combat skills' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Nahkampf (x)',
      description: '...',
      parentAbility: 'combat skills' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Magie wirken',
      description: '...',
      abilityType: 'main' as AbilityTypeEnumType,
    },
    {
      name: 'Magiegespühr',
      description: '...',
      parentAbility: 'spell casting' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Counterspell',
      description: '...',
      parentAbility: 'spell casting' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Ungeteilte Magie',
      description: '...',
      parentAbility: 'spell casting' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Erdmagie',
      description: '...',
      parentAbility: 'spell casting' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Feuermagie',
      description: '...',
      parentAbility: 'spell casting' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Luftmagie',
      description: '...',
      parentAbility: 'spell casting' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Wassermagie',
      description: '...',
      parentAbility: 'spell casting' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Bestienmagie',
      description: '...',
      parentAbility: 'spell casting' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Pflanzenmagie',
      description: '...',
      parentAbility: 'spell casting' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Fluchmagie',
      description: '...',
      parentAbility: 'spell casting' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Psychomagie',
      description: '...',
      parentAbility: 'spell casting' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Dunkelmagie',
      description: '...',
      parentAbility: 'spell casting' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Lichtmagie',
      description: '...',
      parentAbility: 'spell casting' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Nekromagie',
      description: '...',
      parentAbility: 'spell casting' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Himmelsmagie',
      description: '...',
      parentAbility: 'spell casting' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Höllenmagie',
      description: '...',
      parentAbility: 'spell casting' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Raummagie',
      description: '...',
      parentAbility: 'spell casting' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Zeitmagie',
      description: '...',
      parentAbility: 'spell casting' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Erschaffungsmagie',
      description: '...',
      parentAbility: 'spell casting' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Zerstörungsmagie',
      description: '...',
      parentAbility: 'spell casting' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
    {
      name: 'Elementarmagie',
      description: '...',
      parentAbility: 'spell casting' as MainAbilitiesEnumType,
      abilityType: 'extra' as AbilityTypeEnumType,
    },
  ] as AbilitiesSelectType[];

  const insertedAbilities = await db.insert(abilities).values(abilitiesData).returning();
  console.log(`✓ Inserted ${insertedAbilities.length} ability requirements`);

  return insertedAbilities as AbilitiesSelectType[];
};

const mapMainAbilityLabelToEnum = (value: string): MainAbilitiesEnumType => {
  switch (value) {
    case 'Willenskraft':
      return 'willpower';
    case 'Intelligenz':
      return 'intelligence';
    case 'Charisma':
      return 'charisma';
    case 'Initiative':
      return 'initiative';
    case 'Geschick':
      return 'dexterity';
    case 'Stärke':
      return 'strength';
    case 'Widerstand':
      return 'resistance';
    case 'Gewandtheit':
      return 'agility';
    case 'Ballistische Fähigkeiten':
      return 'ballistic skills';
    case 'Kampfgeschick':
      return 'combat skills';
    case 'Magie wirken':
      return 'spell casting';
    default:
      throw Error('Invalid Abilities was passed to mapMainAbilityLabelToEnum()');
  }
};

const getRandomInt = (min: number, max: number): number => {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const seedCharacterAbilities = async (
  characters: CharacterSelectType[],
  abilities: AbilitiesSelectType[]
) => {
  console.log('🌱 Seeding character_abilities...');
  const characterAbilitiesData = [];

  for (const character of characters) {
    const characterId = character.id;
    const currentMain: { main: MainAbilitiesEnumType; total: number } = {
      main: 'willpower',
      total: 0,
    };

    for (const ability of abilities) {
      if (ability.abilityType === 'extra') continue;

      const initial = currentMain.total === 0 ? getRandomInt(20, 60) : currentMain.total;
      const increment = getRandomInt(0, 30);
      const tmpIncrement = ability.abilityType === 'main' ? 3 : 0;

      characterAbilitiesData.push({
        abilityId: ability.id,
        characterId: characterId,
        initialValue: initial,
        increment,
        temporaryModifier: tmpIncrement,
        totalValue: initial + increment + tmpIncrement,
      });

      if (ability.abilityType === 'main') {
        currentMain.main = mapMainAbilityLabelToEnum(ability.name);
        currentMain.total = initial + increment + tmpIncrement;
      }
    }

    currentMain.total = 0;
  }

  const insertedCharacterAbilities = await db
    .insert(characterAbilities)
    .values(characterAbilitiesData)
    .returning();
  console.log(`✓ Inserted ${insertedCharacterAbilities.length} character abilities`);
};

const clearDatabase = async () => {
  console.log('🗑️  Clearing existing data...');
  await db.delete(charactersToCampaigns);
  await db.delete(characters);
  await db.delete(campaigns);
  await db.delete(abilities);
  await db.delete(abilityRequirements);
  console.log('✓ Database cleared');
};

const seed = async () => {
  try {
    if (env.NODE_ENV !== 'dev') throw Error('dont run on prod!');

    console.log('🚀 Starting database seed...\n');

    await clearDatabase();

    const campaignsData = await seedCampaigns();
    const charactersData = await seedCharacters();

    await seedCharactersToCampaigns(campaignsData, charactersData);

    const requirementsData = await seedAbilityRequirements();
    const abilitiesData = await seedAbilities(requirementsData);

    await seedCharacterAbilities(charactersData, abilitiesData);

    await console.log('\n✅ Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seed();
