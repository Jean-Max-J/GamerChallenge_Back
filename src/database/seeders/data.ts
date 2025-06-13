import sequelize from '../../configs/sequelize'; // ton instance Sequelize configurée

async function seed() {
  const queryInterface = sequelize.getQueryInterface();
  const now = new Date();

  try {
    // USERS
    await queryInterface.bulkInsert('users', [
      {
        pseudo: 'alice',
        firstname: 'Alice',
        lastname: 'Dupont',
        email: 'alice@example.com',
        is_verified: true,
        password: 'hashedPwd1',
        created_at: now,
        updated_at: now,
      },
      {
        pseudo: 'bob',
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

    // PLATEFORMES
    await queryInterface.bulkInsert('platforms', [
      { name: 'PC', created_at: now, updated_at: now },
      { name: 'Switch', created_at: now, updated_at: now },
      { name: 'Mobile', created_at: now, updated_at: now },
    ]);

    // GAME_GENRES
    await queryInterface.bulkInsert('game_genres', [
      { game_id: 1, genre_id: 1, created_at: now, updated_at: now },
      { game_id: 1, genre_id: 2, created_at: now, updated_at: now },
      { game_id: 2, genre_id: 2, created_at: now, updated_at: now },
    ]);

    // GAME_PLATFORMS
    await queryInterface.bulkInsert('game_platforms', [
      { game_id: 1, plateforme_id: 1, created_at: now, updated_at: now },
      { game_id: 1, plateforme_id: 2, created_at: now, updated_at: now },
      { game_id: 2, plateforme_id: 2, created_at: now, updated_at: now },
      { game_id: 2, plateforme_id: 3, created_at: now, updated_at: now },
    ]);

    // CHALLENGES
    await queryInterface.bulkInsert('challenges', [
      {
        title: 'Beat the castle',
        slug: 'beat-the-castle',
        description: 'Terminer le château le plus vite possible',
        rules: 'Temps <= 5min',
        creation_date: new Date('2025-06-10'),
        userId: 1,
        gameId: 1,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Collect coins',
        slug: 'collect-coins',
        description: 'Récupérer 100 pièces en une partie',
        rules: 'Coins >= 100',
        creation_date: new Date('2025-06-10'),
        userId: 2,
        gameId: 2,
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
        userId: 2,
        challengeId: 1,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'http://vid.io/2',
        description: 'tout ramassé',
        date_submit: new Date('2025-06-11'),
        userId: 1,
        challengeId: 2,
        created_at: now,
        updated_at: now,
      },
    ]);

    // VOTE_CHALLENGES
    await queryInterface.bulkInsert('vote_challenges', [
      {
        userId: 2,
        challengeId: 1,
        date_vote: new Date('2025-06-11'),
        created_at: now,
        updated_at: now,
      },
      {
        userId: 1,
        challengeId: 2,
        date_vote: new Date('2025-06-11'),
        created_at: now,
        updated_at: now,
      },
    ]);

    // VOTE_PARTICIPATIONS
    await queryInterface.bulkInsert('vote_participations', [
      {
        userId: 1,
        participationId: 1,
        date_vote: new Date('2025-06-11'),
        created_at: now,
        updated_at: now,
      },
      {
        userId: 2,
        participationId: 2,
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
