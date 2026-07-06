// import { describe, test, expect, vi, beforeEach } from 'vitest';
// import request from 'supertest';
// import { app } from '../../index';
// import * as characterQueries from '../../db/queries/characterQueries';
// import type { CharacterSelectType, MyCharacterResponseType } from '@shared/index';
// import type { CharacterBasicStatsSelectType } from '@shared/db/schema/characterBasicStats';

// vi.mock('../../db/queries/characterQueries');

// const mockCharacter = {
//   id: 1,
//   name: 'Aragorn',
//   level: 10,
//   adventureRank: null,
//   userId: 'user-1',
//   sex: 'male' as const,
//   age: 35,
//   relativeAge: null,
//   height: null,
//   maritalStatus: null,
//   religion: 'none' as const,
//   languages: ['common' as const],
//   race: 'human' as const,
//   occupation: 'none' as const,
//   ageStrength: 1,
//   birthDate: '1990-01-01',
//   createdAt: new Date(),
//   updatedAt: null,
// } satisfies CharacterSelectType;

// const mockBasicStats = {
//   id: 1,
//   characterId: 1,
//   toughnessPoints: 0,
//   destinyPoints: 0,
//   socialStatusPoints: 0,
//   socialStatusRank: 'Vogelfreier' as const,
//   movement: 0,
//   jumpHeight: 0,
//   jumpWidth: 0,
//   throwingDistance: 0,
//   initiativeBonus: 0,
//   healthTotal: 0,
//   healthCurrently: 0,
//   healthTemp: null,
//   manaTotal: 0,
//   manaCurrently: 0,
//   manaTemp: null,
//   focusTotal: 0,
//   focusCurrently: 0,
//   focusTemp: null,
//   angerTotal: 0,
//   angerCurrently: 0,
//   angerTemp: null,
//   createdAt: new Date(),
//   updatedAt: null,
// } satisfies CharacterBasicStatsSelectType;

// const mockCharacterWithStats = {
//   character: {
//     ...mockCharacter,
//     basicStats: mockBasicStats,
//     playerName: 'Alice',
//     playerImage: null,
//   },
// };

// const mockMyCharacterResponse: MyCharacterResponseType = {
//   character: {
//     ...mockCharacter,
//     campaign: 'The Fellowship',
//     campaignId: 1,
//   },
// };

// beforeEach(() => {
//   vi.resetAllMocks();
// });

// describe('Character Endpoints', () => {
//   // GET ALL
//   test('GET /api/v1/character/all - should return all characters', async () => {
//     vi.spyOn(characterQueries, 'selectAllCharacters').mockResolvedValue([mockCharacter]);

//     const res = await request(app).get('/api/v1/character/all');
//     expect(res.status).toBe(200);
//     expect(res.body).toBeInstanceOf(Array);
//     expect(res.body).toHaveLength(1);
//   });

//   // GET BY ID
//   test('GET /api/v1/character/:id - should return character', async () => {
//     vi.spyOn(characterQueries, 'selectCharacterById').mockResolvedValue(
//       mockCharacterWithStats as any
//     );

//     const res = await request(app).get('/api/v1/character/1');
//     expect(res.status).toBe(200);
//     expect(res.body.character.name).toBe('Aragorn');
//   });

//   test('GET /api/v1/character/:id - should return 404 for unknown id', async () => {
//     vi.spyOn(characterQueries, 'selectCharacterById').mockResolvedValue(null);

//     const res = await request(app).get('/api/v1/character/99999');
//     expect(res.status).toBe(404);
//   });

//   // GET BY PLAYER
//   test('GET /api/v1/character/player/:player - should return characters for player', async () => {
//     vi.spyOn(characterQueries, 'selectAllCharactersByPlayer').mockResolvedValue([
//       mockMyCharacterResponse,
//     ]);

//     const res = await request(app).get('/api/v1/character/player/Alice');
//     expect(res.status).toBe(200);
//     expect(res.body).toBeInstanceOf(Array);
//   });

//   // GET BY CAMPAIGN
//   test('GET /api/v1/character/campaign/:campaignId - should return characters in campaign', async () => {
//     vi.spyOn(characterQueries, 'selectAllCharactersInCampaign').mockResolvedValue([
//       mockCharacterWithStats as any,
//     ]);

//     const res = await request(app).get('/api/v1/character/campaign/1');
//     expect(res.status).toBe(200);
//     expect(res.body).toBeInstanceOf(Array);
//   });

//   // POST
//   test('POST /api/v1/character - should create character', async () => {
//     vi.spyOn(characterQueries, 'insertCharacter').mockResolvedValue(mockCharacter);

//     const res = await request(app)
//       .post('/api/v1/character')
//       .send({
//         name: 'Aragorn',
//         level: 10,
//         player: 'Alice',
//         sex: 'male',
//         age: 35,
//         religion: 'none',
//         languages: ['common'],
//         race: 'human',
//         occupation: 'none',
//         ageStrength: 1,
//         birthDate: '1990-01-01',
//       });
//     expect(res.status).toBe(201);
//   });

//   test('POST /api/v1/character - should return 400 for invalid input', async () => {
//     const res = await request(app)
//       .post('/api/v1/character')
//       .send({ name: 'missing required fields' });
//     expect(res.status).toBe(400);
//   });

//   // DELETE
//   test('DELETE /api/v1/character/:id - should delete character', async () => {
//     vi.spyOn(characterQueries, 'deleteCharacterById').mockResolvedValue([mockCharacter]);

//     const res = await request(app).delete('/api/v1/character/1');
//     expect(res.status).toBe(204);
//   });

//   test('DELETE /api/v1/character/:id - should return 404 for unknown id', async () => {
//     vi.spyOn(characterQueries, 'deleteCharacterById').mockResolvedValue([]);

//     const res = await request(app).delete('/api/v1/character/99999');
//     expect(res.status).toBe(404);
//   });

//   // PATCH
//   test('PATCH /api/v1/character/:id - should update character', async () => {
//     vi.spyOn(characterQueries, 'updateCharacterById').mockResolvedValue(mockCharacter);

//     const res = await request(app)
//       .patch('/api/v1/character/1')
//       .send({ name: 'Aragorn Updated' });
//     expect(res.status).toBe(200);
//   });
// });
