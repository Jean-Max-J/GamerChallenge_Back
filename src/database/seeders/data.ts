import sequelize from '../../configs/sequelize';

async function seed() {
  const queryInterface = sequelize.getQueryInterface();
  const now = new Date();

  try {
    // USERS
    await queryInterface.bulkInsert('users', [
      {
        username: 'alice',
        firstname: 'Alice',
        lastname: 'Dupont',
        email: 'alice@example.com',
        is_verified: true,
        password: 'hashedPwd1',
        created_at: now,
        updated_at: now,
      },
      {
        username: 'bob',
        firstname: 'Bob',
        lastname: 'Martin',
        email: 'bob@example.com',
        is_verified: false,
        password: 'hashedPwd2',
        created_at: now,
        updated_at: now,
      },
    ]);

    // GAMES
    await queryInterface.bulkInsert('games', [
      {
        name: 'Super Mario',
        slug: 'super-mario',
        synopsis: 'A platformer adventure',
        release_date: new Date('2023-09-01'),
        editor: 'Nintendo',
        developper: 'Nintendo',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Zelda Quest',
        slug: 'zelda-quest',
        synopsis: 'An epic action-adventure',
        release_date: new Date('2024-02-15'),
        editor: 'Nintendo',
        developper: 'Nintendo',
        created_at: now,
        updated_at: now,
      },
    ]);

    // GENRES
    await queryInterface.bulkInsert('genres', [
      { name: 'Action', created_at: now, updated_at: now },
      { name: 'Adventure', created_at: now, updated_at: now },
      { name: 'Puzzle', created_at: now, updated_at: now },
    ]);

    // PLATFORMS
    await queryInterface.bulkInsert('platforms', [
      { name: 'PC', created_at: now, updated_at: now },
      { name: 'Switch', created_at: now, updated_at: now },
      { name: 'Mobile', created_at: now, updated_at: now },
    ]);

    // GAME_GENRES (many-to-many)
    await queryInterface.bulkInsert('game_genres', [
      { game_id: 1, genre_id: 1, created_at: now, updated_at: now },
      { game_id: 1, genre_id: 2, created_at: now, updated_at: now },
      { game_id: 2, genre_id: 2, created_at: now, updated_at: now },
    ]);

    // GAME_PLATFORMS (many-to-many)
    await queryInterface.bulkInsert('game_platforms', [
      { game_id: 1, platform_id: 1, created_at: now, updated_at: now },
      { game_id: 1, platform_id: 2, created_at: now, updated_at: now },
      { game_id: 2, platform_id: 2, created_at: now, updated_at: now },
      { game_id: 2, platform_id: 3, created_at: now, updated_at: now },
    ]);

    // CHALLENGES
    await queryInterface.bulkInsert('challenges', [
      {
        title: 'Beat the castle',
        slug: 'beat-the-castle',
        description: 'Terminer le château le plus vite possible',
        rules: 'Temps <= 5min',
        creation_date: new Date('2025-06-10'),
        user_id: 1,
        game_id: 1,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Collect coins',
        slug: 'collect-coins',
        description: 'Récupérer 100 pièces en une partie',
        rules: 'Coins >= 100',
        creation_date: new Date('2025-06-10'),
        user_id: 2,
        game_id: 2,
        created_at: now,
        updated_at: now,
      },
    ]);

    // PARTICIPATIONS
    await queryInterface.bulkInsert('participations', [
      {
        video_url: 'http://vid.io/1',
        description: 'Ma run rapide',
        date_submit: new Date('2025-06-11'),
        user_id: 2,
        challenge_id: 1,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'http://vid.io/2',
        description: 'tout ramassé',
        date_submit: new Date('2025-06-11'),
        user_id: 1,
        challenge_id: 2,
        created_at: now,
        updated_at: now,
      },
    ]);

    // CHALLENGE_VOTES (renommé table en lowercase + underscore pour cohérence)
    await queryInterface.bulkInsert('challenge_votes', [
      {
        user_id: 2,
        challenge_id: 1,
        date_vote: new Date('2025-06-11'),
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 1,
        challenge_id: 2,
        date_vote: new Date('2025-06-11'),
        created_at: now,
        updated_at: now,
      },
    ]);

    // PARTICIPATION_VOTES
    await queryInterface.bulkInsert('participation_votes', [
      {
        user_id: 1,
        participation_id: 1,
        date_vote: new Date('2025-06-11'),
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 2,
        participation_id: 2,
        date_vote: new Date('2025-06-11'),
        created_at: now,
        updated_at: now,
      },
    ]);

    console.log('✅ Seed completed');
  } catch (error) {
    console.error('❌ Seed failed:', error);
  } finally {
    await sequelize.close();
  }
}

seed();
