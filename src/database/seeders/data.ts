import sequelize from '../../configs/sequelize'; // ton instance Sequelize configurée

async function seed() {
  const queryInterface = sequelize.getQueryInterface();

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
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        pseudo: 'bob',
        firstname: 'Bob',
        lastname: 'Martin',
        email: 'bob@example.com',
        is_verified: false,
        password: 'hashedPwd2',
        created_at: new Date(),
        updated_at: new Date(),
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
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Zelda Quest',
        slug: 'zelda-quest',
        synopsis: 'An epic action-adventure',
        release_date: new Date('2024-02-15'),
        editor: 'Nintendo',
        developper: 'Nintendo',
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);

    // GENRES
    await queryInterface.bulkInsert('genres', [
      { name: 'Action', created_at: new Date(), updated_at: new Date() },
      { name: 'Adventure', created_at: new Date(), updated_at: new Date() },
      { name: 'Puzzle', created_at: new Date(), updated_at: new Date() },
    ]);

    // PLATEFORMES
    await queryInterface.bulkInsert('plateformes', [
      { name: 'PC', created_at: new Date(), updated_at: new Date() },
      { name: 'Switch', created_at: new Date(), updated_at: new Date() },
      { name: 'Mobile', created_at: new Date(), updated_at: new Date() },
    ]);

    // GAME_GENRES
    await queryInterface.bulkInsert('game_genres', [
      { gameId: 1, genreId: 1, created_at: new Date(), updated_at: new Date() },
      { gameId: 1, genreId: 2, created_at: new Date(), updated_at: new Date() },
      { gameId: 2, genreId: 2, created_at: new Date(), updated_at: new Date() },
    ]);

    // GAME_PLATFORMS
    await queryInterface.bulkInsert('game_platforms', [
      { gameId: 1, plateformeId: 1, created_at: new Date(), updated_at: new Date() },
      { gameId: 1, plateformeId: 2, created_at: new Date(), updated_at: new Date() },
      { gameId: 2, plateformeId: 2, created_at: new Date(), updated_at: new Date() },
      { gameId: 2, plateformeId: 3, created_at: new Date(), updated_at: new Date() },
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
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        title: 'Collect coins',
        slug: 'collect-coins',
        description: 'Récupérer 100 pièces en une partie',
        rules: 'Coins >= 100',
        creation_date: new Date('2025-06-10'),
        userId: 2,
        gameId: 2,
        created_at: new Date(),
        updated_at: new Date(),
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
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        video_url: 'http://vid.io/2',
        description: 'tout ramassé',
        date_submit: new Date('2025-06-11'),
        userId: 1,
        challengeId: 2,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);

    // VOTE_CHALLENGES
    await queryInterface.bulkInsert('vote_challenges', [
      { userId: 2, challengeId: 1, date_vote: new Date('2025-06-11'), created_at: new Date(), updated_at: new Date() },
      { userId: 1, challengeId: 2, date_vote: new Date('2025-06-11'), created_at: new Date(), updated_at: new Date() },
    ]);

    // VOTE_PARTICIPATIONS
    await queryInterface.bulkInsert('vote_participations', [
      { userId: 1, participationId: 1, date_vote: new Date('2025-06-11'), created_at: new Date(), updated_at: new Date() },
      { userId: 2, participationId: 2, date_vote: new Date('2025-06-11'), created_at: new Date(), updated_at: new Date() },
    ]);

    console.log('✅ Seed completed');
  } catch (error) {
    console.error('❌ Seed failed:', error);
  } finally {
    await sequelize.close();
  }
}

seed();
