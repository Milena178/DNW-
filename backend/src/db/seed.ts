import { db } from './index';
import { campaigns } from '@shared/db/schema/campaigns';
import { characters } from '@shared/db/schema/characters';
import { charactersToCampaigns } from '@shared/db/schema/charactersToCampaigns';
import {
  AbilityTypeEnumType,
  LanguageEnumType,
  MainAbilitiesEnumType,
  OccupationEnumType,
  RaceEnumType,
  ReligionEnumType,
  SexEnumType,
} from '@shared/db/schema/enums';
import { env } from '../utils/env';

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

  return insertedCampaigns;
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

  return insertedCharacters;
};

const seedCharactersToCampaigns = async (
  campaignsData: (typeof campaigns.$inferSelect)[],
  charactersData: (typeof characters.$inferSelect)[]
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

const seedAbilities = async () => {
  console.log('🌱 Seeding abilities...');

  const abilities = [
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
  ];
};

const clearDatabase = async () => {
  console.log('🗑️  Clearing existing data...');
  await db.delete(charactersToCampaigns);
  await db.delete(characters);
  await db.delete(campaigns);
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

    console.log('\n✅ Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seed();
