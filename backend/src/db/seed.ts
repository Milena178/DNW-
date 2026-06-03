import { db } from './index';
import { user, account, session, verification } from '@shared/db/schema/auth';
import type { MainAbilitiesEnumType } from '@shared/db/schema/enums';
import { env } from '../utils/env';
import { auth } from '../auth';
import { eq, inArray } from 'drizzle-orm';
import {
  abilities,
  type AbilitiesSelectType,
  abilityRequirements,
  campaigns,
  type CampaignSelectType,
  characterAbilities,
  CharacterInsertType,
  characters,
  type CharacterSelectType,
  charactersToCampaigns,
  getRankFromSocialStatusPoints,
  initialRaceStats,
  InitialRaceStatsSelectType,
  usersCampaigns,
} from '@shared/index';
import { campaignsData } from './seedData/campaigns';
import { charactersData } from './seedData/characters';
import { abilitiesData } from './seedData/abilities';
import { requirements } from './seedData/requirements';
import { initialRaceStatsData } from './seedData/initialRaceStats';
import { usersData } from './seedData/testUsers';
import {
  characterBasicStats,
  CharacterBasicStatsInsertType,
} from '@shared/db/schema/characterBasicStats';
import { basicStatsData } from './seedData/characterBasicStats';

const seedUsers = async () => {
  console.log('🌱 Seeding users...');

  for (const userData of usersData) {
    await auth.api.signUpEmail({
      body: {
        email: userData.email,
        password: userData.password,
        name: userData.name,
      },
    });

    if (userData.role === 'admin') {
      const insertedUser = await db.query.user.findFirst({
        where: (u, { eq }) => eq(u.email, userData.email),
      });

      if (!insertedUser)
        throw new Error(`User ${userData.email} nicht gefunden nach Insert`);

      await db.update(user).set({ role: 'admin' }).where(eq(user.email, userData.email));
    }
  }

  const insertedUsers = await db
    .select()
    .from(user)
    .where(
      inArray(
        user.email,
        usersData.map(u => u.email)
      )
    );

  console.log(`✓ Inserted ${insertedUsers.length} users`);
  return insertedUsers;
};

const seedUsersCampaigns = async (
  insertedUsers: Awaited<ReturnType<typeof seedUsers>>,
  campaignsData: CampaignSelectType[]
) => {
  console.log('🌱 Seeding users-campaigns relationships...');

  const player1 = insertedUsers.find(u => u.email === 'spieler1@test.de');
  const player2 = insertedUsers.find(u => u.email === 'spieler2@test.de');
  const player3 = insertedUsers.find(u => u.email === 'spieler3@test.de');
  if (!player1 || !player2 || !player3) throw new Error('Not all players found');

  const relationships = [];

  relationships.push(
    { userId: player1.id, campaignId: campaignsData[0].id, role: 'dm' as const },
    { userId: player1.id, campaignId: campaignsData[1].id, role: 'player' as const },
    { userId: player1.id, campaignId: campaignsData[2].id, role: 'player' as const },
    { userId: player2.id, campaignId: campaignsData[1].id, role: 'dm' as const },
    { userId: player2.id, campaignId: campaignsData[0].id, role: 'player' as const },
    { userId: player2.id, campaignId: campaignsData[3].id, role: 'player' as const },
    { userId: player2.id, campaignId: campaignsData[4].id, role: 'player' as const },
    { userId: player3.id, campaignId: campaignsData[3].id, role: 'dm' as const },
    { userId: player3.id, campaignId: campaignsData[2].id, role: 'player' as const },
    { userId: player3.id, campaignId: campaignsData[5].id, role: 'player' as const },
    { userId: player3.id, campaignId: campaignsData[4].id, role: 'player' as const }
  );

  const inserted = await db.insert(usersCampaigns).values(relationships).returning();
  console.log(`✓ Inserted ${inserted.length} user-campaign relationships`);
};

const seedCampaigns = async () => {
  console.log('🌱 Seeding campaigns...');

  const insertedCampaigns = await db.insert(campaigns).values(campaignsData).returning();
  console.log(`✓ Inserted ${insertedCampaigns.length} campaigns`);

  return insertedCampaigns as CampaignSelectType[];
};

const seedCharacters = async (insertedUsers: Awaited<ReturnType<typeof seedUsers>>) => {
  console.log('🌱 Seeding characters...');
  const hydratedData: CharacterInsertType[] = [];
  let userIndex = 0;

  for (const character of charactersData) {
    const userId = insertedUsers[userIndex].id;

    hydratedData.push({
      ...character,
      userId: character.userId.replace('<USER_ID>', userId),
    });

    userIndex = userIndex < insertedUsers.length ? userIndex++ : 0;
  }

  const insertedCharacters = await db.insert(characters).values(hydratedData).returning();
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
  console.log('🌱 Seeding ability_requirements...');

  const insertedAbilityRequirements = await db
    .insert(abilityRequirements)
    .values(requirements)
    .returning();

  console.log(`✓ Inserted ${insertedAbilityRequirements.length} ability requirements`);
  return requirements;
};

const seedAbilities = async () => {
  console.log('🌱 Seeding abilities...');

  const insertedAbilities = await db.insert(abilities).values(abilitiesData).returning();
  console.log(`✓ Inserted ${insertedAbilities.length} ability requirements`);

  return insertedAbilities as AbilitiesSelectType[];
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
        currentMain.main = ability.name as MainAbilitiesEnumType;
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

const seedInitialRaceStats = async () => {
  console.log('🌱 Seeding initial race stats...');

  const insertedInitialRaceStats = await db
    .insert(initialRaceStats)
    .values(initialRaceStatsData)
    .returning();
  console.log(`✓ Inserted ${insertedInitialRaceStats.length} initial race stats`);

  return insertedInitialRaceStats as InitialRaceStatsSelectType[];
};

const seedCharacterBasicStats = async (characters: CharacterSelectType[]) => {
  console.log('🌱 Seeding character basic stats...');
  const hydratedData: CharacterBasicStatsInsertType[] = [];
  let basicStatsIndex = 0;

  for (const character of characters) {
    const basicStats = basicStatsData[basicStatsIndex];
    const { socialStatusPoints } = basicStats;

    hydratedData.push({
      ...basicStats,
      socialStatusRank: getRankFromSocialStatusPoints(socialStatusPoints),
      characterId: character.id,
    });

    basicStatsIndex = basicStatsIndex < basicStatsData.length ? basicStatsIndex++ : 0;
  }

  const insertedCharacterBasicStats = await db
    .insert(characterBasicStats)
    .values(hydratedData)
    .returning();
  console.log(`✓ Inserted ${insertedCharacterBasicStats.length} character abilities`);
};
//Nur für den Playtest
const seedPlaytestEnvironment = async (abilitiesData: AbilitiesSelectType[]) => {
  console.log('\n🎮 Seeding Playtest Environment...');

  const playtestUser = await db.query.user.findFirst({
    where: (u, { eq }) => eq(u.email, 'playtester@test.de'),
  });

  if (!playtestUser)
    throw new Error('Playtest User (playtester@test.de) nicht gefunden!');

  const playtestCampaign = await db.query.campaigns.findFirst({
    where: (c, { eq }) => eq(c.title, 'Playtest'),
  });

  if (!playtestCampaign) throw new Error('Playtest Kampagne nicht gefunden!');

  const playtestCharacter = await db.query.characters.findFirst({
    where: (c, { eq }) => eq(c.name, 'Playtest Held'),
  });

  if (!playtestCharacter) throw new Error('Playtest Charakter nicht gefunden!');

  await db.insert(usersCampaigns).values({
    userId: playtestUser.id,
    campaignId: playtestCampaign.id,
    role: 'player' as const,
  });
  console.log('🌱 Linked Playtest User to Campaign');

  await db.insert(charactersToCampaigns).values({
    characterId: playtestCharacter.id,
    campaignId: playtestCampaign.id,
  });
  console.log('🌱 Linked Playtest Character to Campaign');

  console.log('🌱 Seeding specific Playtest Abilities...');
  const playtestAbilitiesData = [];

  for (const ability of abilitiesData) {
    if (ability.abilityType === 'extra') continue;

    const tmpIncrement = 0;

    let initial = getRandomInt(20, 50);
    let increment = getRandomInt(0, 20);

    if (ability.name === 'spell casting') {
      initial = 50;
      increment = 0;
    }

    playtestAbilitiesData.push({
      abilityId: ability.id,
      characterId: playtestCharacter.id,
      initialValue: initial,
      increment,
      temporaryModifier: tmpIncrement,
      totalValue: initial + increment + tmpIncrement,
    });
  }

  await db.insert(characterAbilities).values(playtestAbilitiesData);

  console.log('✓ Playtest Environment erfolgreich erstellt!');
};

const clearDatabase = async () => {
  console.log('🗑️  Clearing existing data...');
  await db.delete(usersCampaigns);
  await db.delete(characterAbilities);
  await db.delete(charactersToCampaigns);
  await db.delete(characterBasicStats);
  await db.delete(characters);
  await db.delete(campaigns);
  await db.delete(abilities);
  await db.delete(abilityRequirements);
  await db.delete(initialRaceStats);
  await db.delete(session);
  await db.delete(verification);
  await db.delete(account);
  await db.delete(user);
  console.log('✓ Database cleared');
};

const seed = async () => {
  try {
    if (env.NODE_ENV !== 'dev') throw Error('dont run on prod!');

    console.log('🚀 Starting database seed...\n');

    await clearDatabase();
    const insertedUsers = await seedUsers();

    const campaignsData = await seedCampaigns();
    const charactersData = await seedCharacters(insertedUsers);

    await seedCharactersToCampaigns(campaignsData, charactersData);
    await seedUsersCampaigns(insertedUsers, campaignsData);
    await seedCharacterBasicStats(charactersData);

    await seedAbilityRequirements();
    const abilitiesData = await seedAbilities();

    //await seedCharacterAbilities(charactersData, abilitiesData);
    await seedInitialRaceStats();

    const normalCharacters = charactersData.filter(c => c.name !== 'Playtest Held');
    await seedCharacterAbilities(normalCharacters, abilitiesData);

    // nur für den Playtest
    await seedPlaytestEnvironment(abilitiesData);

    await console.log('\n✅ Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seed();
