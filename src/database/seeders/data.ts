import sequelize from '../../configs/sequelize';

async function seed() {
  const queryInterface = sequelize.getQueryInterface();
  const now = new Date();

  try {
    // USERS (8 utilisateurs au lieu de 2)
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
      {
        username: 'charlie',
        firstname: 'Charlie',
        lastname: 'Rousseau',
        email: 'charlie@example.com',
        is_verified: true,
        password: 'hashedPwd3',
        created_at: now,
        updated_at: now,
      },
      {
        username: 'diana',
        firstname: 'Diana',
        lastname: 'Lambert',
        email: 'diana@example.com',
        is_verified: true,
        password: 'hashedPwd4',
        created_at: now,
        updated_at: now,
      },
      {
        username: 'ethan',
        firstname: 'Ethan',
        lastname: 'Moreau',
        email: 'ethan@example.com',
        is_verified: false,
        password: 'hashedPwd5',
        created_at: now,
        updated_at: now,
      },
      {
        username: 'fiona',
        firstname: 'Fiona',
        lastname: 'Bernard',
        email: 'fiona@example.com',
        is_verified: true,
        password: 'hashedPwd6',
        created_at: now,
        updated_at: now,
      },
      {
        username: 'gabriel',
        firstname: 'Gabriel',
        lastname: 'Petit',
        email: 'gabriel@example.com',
        is_verified: true,
        password: 'hashedPwd7',
        created_at: now,
        updated_at: now,
      },
      {
        username: 'helena',
        firstname: 'Helena',
        lastname: 'Roux',
        email: 'helena@example.com',
        is_verified: false,
        password: 'hashedPwd8',
        created_at: now,
        updated_at: now,
      },
    ]);

    // GAMES (8 jeux réels au lieu de 2)
    await queryInterface.bulkInsert('games', [
      {
        name: 'Super Mario Odyssey',
        slug: 'super-mario-odyssey',
        synopsis: 'Mario embarks on a massive, globe-trotting 3D adventure and uses his incredible new abilities to collect Moons so he can power up his airship, the Odyssey.',
        release_date: new Date('2017-10-27'),
        editor: 'Nintendo',
        developper: 'Nintendo EPD',
        game_cover: 'https://assets.nintendo.com/image/upload/c_fill,w_1200/q_auto:best/f_auto/dpr_2.0/ncom/software/switch/70010000000877/c6553f0e3d3667d6e8e8a9be3b61c6616d5b4dac29b79ea0074b5321b87b1320',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'The Legend of Zelda: Breath of the Wild',
        slug: 'zelda-breath-of-the-wild',
        synopsis: 'Step into a world of discovery, exploration and adventure in this open-air adventure for Nintendo Switch and Wii U.',
        release_date: new Date('2017-03-03'),
        editor: 'Nintendo',
        developper: 'Nintendo EPD',
        game_cover: 'https://assets.nintendo.com/image/upload/c_fill,w_1200/q_auto:best/f_auto/dpr_2.0/ncom/software/switch/70010000000025/7137262b5a64d921e193653f8aa0b722925abc5680380ca0e18a5cfd91697f58',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Elden Ring',
        slug: 'elden-ring',
        synopsis: 'Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between.',
        release_date: new Date('2022-02-25'),
        editor: 'Bandai Namco Entertainment',
        developper: 'FromSoftware',
        game_cover: 'https://image.api.playstation.com/vulcan/ap/rnd/202110/2000/phvVT0qZfcRms5qDAk0SI3CM.png',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Cyberpunk 2077',
        slug: 'cyberpunk-2077',
        synopsis: 'An open-world, action-adventure story set in Night City, a megalopolis obsessed with power, glamour and body modification.',
        release_date: new Date('2020-12-10'),
        editor: 'CD Projekt',
        developper: 'CD Projekt RED',
        game_cover: 'https://image.api.playstation.com/vulcan/ap/rnd/202111/3013/cKZ4tKNNafkVltHAb9RIECU2.png',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Among Us',
        slug: 'among-us',
        synopsis: 'Play online or over local WiFi with 4-15 players as you attempt to prep your spaceship for departure.',
        release_date: new Date('2018-06-15'),
        editor: 'InnerSloth',
        developper: 'InnerSloth',
        game_cover: 'https://cdn.cloudflare.steamstatic.com/steam/apps/945360/header.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Hollow Knight',
        slug: 'hollow-knight',
        synopsis: 'Forge your own path in Hollow Knight! An epic action adventure through a vast ruined kingdom of insects and heroes.',
        release_date: new Date('2017-02-24'),
        editor: 'Team Cherry',
        developper: 'Team Cherry',
        game_cover: 'https://cdn.cloudflare.steamstatic.com/steam/apps/367520/header.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Fall Guys',
        slug: 'fall-guys',
        synopsis: 'Fall Guys is a massively multiplayer party game with up to 60 players online in a free-for-all struggle.',
        release_date: new Date('2020-08-04'),
        editor: 'Devolver Digital',
        developper: 'Mediatonic',
        game_cover: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1097150/header.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Hades',
        slug: 'hades',
        synopsis: 'Defy the god of death as you hack and slash out of the Underworld in this rogue-like dungeon crawler.',
        release_date: new Date('2020-09-17'),
        editor: 'Supergiant Games',
        developper: 'Supergiant Games',
        game_cover: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1145360/header.jpg',
        created_at: now,
        updated_at: now,
      },
    
    ]);

    // GENRES (12 genres au lieu de 3)
    await queryInterface.bulkInsert('genres', [
      { name: 'Action', created_at: now, updated_at: now },
      { name: 'Adventure', created_at: now, updated_at: now },
      { name: 'Puzzle', created_at: now, updated_at: now },
      { name: 'RPG', created_at: now, updated_at: now },
      { name: 'Platformer', created_at: now, updated_at: now },
      { name: 'Open World', created_at: now, updated_at: now },
      { name: 'Roguelike', created_at: now, updated_at: now },
      { name: 'Multiplayer', created_at: now, updated_at: now },
      { name: 'Party Game', created_at: now, updated_at: now },
      { name: 'Indie', created_at: now, updated_at: now },
      { name: 'Metroidvania', created_at: now, updated_at: now },
      { name: 'Souls-like', created_at: now, updated_at: now },
    ]);

    // PLATFORMS (6 plateformes au lieu de 3)
    await queryInterface.bulkInsert('platforms', [
      { name: 'PC', created_at: now, updated_at: now },
      { name: 'Nintendo Switch', created_at: now, updated_at: now },
      { name: 'Mobile', created_at: now, updated_at: now },
      { name: 'PlayStation 5', created_at: now, updated_at: now },
      { name: 'Xbox Series X/S', created_at: now, updated_at: now },
      { name: 'Steam Deck', created_at: now, updated_at: now },
    ]);

    // GAME_GENRES (associations réalistes)
    await queryInterface.bulkInsert('game_genres', [
      // Super Mario Odyssey
      { game_id: 1, genre_id: 5, created_at: now, updated_at: now }, // Platformer
      { game_id: 1, genre_id: 2, created_at: now, updated_at: now }, // Adventure
      // Zelda BOTW
      { game_id: 2, genre_id: 2, created_at: now, updated_at: now }, // Adventure
      { game_id: 2, genre_id: 6, created_at: now, updated_at: now }, // Open World
      { game_id: 2, genre_id: 1, created_at: now, updated_at: now }, // Action
      // Elden Ring
      { game_id: 3, genre_id: 4, created_at: now, updated_at: now }, // RPG
      { game_id: 3, genre_id: 6, created_at: now, updated_at: now }, // Open World
      { game_id: 3, genre_id: 12, created_at: now, updated_at: now }, // Souls-like
      // Cyberpunk 2077
      { game_id: 4, genre_id: 4, created_at: now, updated_at: now }, // RPG
      { game_id: 4, genre_id: 6, created_at: now, updated_at: now }, // Open World
      { game_id: 4, genre_id: 1, created_at: now, updated_at: now }, // Action
      // Among Us
      { game_id: 5, genre_id: 8, created_at: now, updated_at: now }, // Multiplayer
      { game_id: 5, genre_id: 9, created_at: now, updated_at: now }, // Party Game
      { game_id: 5, genre_id: 10, created_at: now, updated_at: now }, // Indie
      // Hollow Knight
      { game_id: 6, genre_id: 11, created_at: now, updated_at: now }, // Metroidvania
      { game_id: 6, genre_id: 1, created_at: now, updated_at: now }, // Action
      { game_id: 6, genre_id: 10, created_at: now, updated_at: now }, // Indie
      // Fall Guys
      { game_id: 7, genre_id: 8, created_at: now, updated_at: now }, // Multiplayer
      { game_id: 7, genre_id: 9, created_at: now, updated_at: now }, // Party Game
      { game_id: 7, genre_id: 5, created_at: now, updated_at: now }, // Platformer
      // Hades
      { game_id: 8, genre_id: 7, created_at: now, updated_at: now }, // Roguelike
      { game_id: 8, genre_id: 1, created_at: now, updated_at: now }, // Action
      { game_id: 8, genre_id: 10, created_at: now, updated_at: now }, // Indie
    ]);

    // GAME_PLATFORMS (associations réalistes)
    await queryInterface.bulkInsert('game_platforms', [
      // Super Mario Odyssey - Nintendo Switch exclusif
      { game_id: 1, platform_id: 2, created_at: now, updated_at: now },
      // Zelda BOTW - Nintendo Switch exclusif
      { game_id: 2, platform_id: 2, created_at: now, updated_at: now },
      // Elden Ring - Multi-plateformes
      { game_id: 3, platform_id: 1, created_at: now, updated_at: now }, // PC
      { game_id: 3, platform_id: 4, created_at: now, updated_at: now }, // PS5
      { game_id: 3, platform_id: 5, created_at: now, updated_at: now }, // Xbox
      { game_id: 3, platform_id: 6, created_at: now, updated_at: now }, // Steam Deck
      // Cyberpunk 2077 - Multi-plateformes
      { game_id: 4, platform_id: 1, created_at: now, updated_at: now }, // PC
      { game_id: 4, platform_id: 4, created_at: now, updated_at: now }, // PS5
      { game_id: 4, platform_id: 5, created_at: now, updated_at: now }, // Xbox
      // Among Us - Multi-plateformes
      { game_id: 5, platform_id: 1, created_at: now, updated_at: now }, // PC
      { game_id: 5, platform_id: 2, created_at: now, updated_at: now }, // Switch
      { game_id: 5, platform_id: 3, created_at: now, updated_at: now }, // Mobile
      // Hollow Knight - Multi-plateformes
      { game_id: 6, platform_id: 1, created_at: now, updated_at: now }, // PC
      { game_id: 6, platform_id: 2, created_at: now, updated_at: now }, // Switch
      { game_id: 6, platform_id: 6, created_at: now, updated_at: now }, // Steam Deck
      // Fall Guys - Multi-plateformes
      { game_id: 7, platform_id: 1, created_at: now, updated_at: now }, // PC
      { game_id: 7, platform_id: 2, created_at: now, updated_at: now }, // Switch
      { game_id: 7, platform_id: 4, created_at: now, updated_at: now }, // PS5
      { game_id: 7, platform_id: 5, created_at: now, updated_at: now }, // Xbox
      // Hades - Multi-plateformes
      { game_id: 8, platform_id: 1, created_at: now, updated_at: now }, // PC
      { game_id: 8, platform_id: 2, created_at: now, updated_at: now }, // Switch
    ]);

    // CHALLENGES (12 défis au lieu de 2)
    await queryInterface.bulkInsert('challenges', [
      {
        title: 'Mario Speedrun Metro Kingdom',
        slug: 'mario-speedrun-metro-kingdom',
        description: 'Terminer le Metro Kingdom le plus rapidement possible',
        rules: 'Temps <= 15 minutes, Any%',
        creation_date: new Date('2025-06-10'),
        user_id: 1,
        game_id: 1,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Zelda Divine Beast Rush',
        slug: 'zelda-divine-beast-rush',
        description: 'Vaincre les 4 Divine Beasts en un minimum de temps',
        rules: 'Chrono continu, pas de pause',
        creation_date: new Date('2025-06-09'),
        user_id: 2,
        game_id: 2,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Elden Ring Boss Rush',
        slug: 'elden-ring-boss-rush',
        description: 'Vaincre Margit, Godrick et Rennala sans mourir',
        rules: 'No death run, level max 50',
        creation_date: new Date('2025-06-08'),
        user_id: 3,
        game_id: 3,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Cyberpunk Stealth Master',
        slug: 'cyberpunk-stealth-master',
        description: 'Terminer "The Pickup" en mode furtif complet',
        rules: 'Aucune alerte, aucun KO',
        creation_date: new Date('2025-06-07'),
        user_id: 4,
        game_id: 4,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Among Us Perfect Detective',
        slug: 'among-us-perfect-detective',
        description: 'Identifier correctement tous les imposteurs en tant que crewmate',
        rules: '5 parties consécutives réussies',
        creation_date: new Date('2025-06-06'),
        user_id: 5,
        game_id: 5,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Hollow Knight Steel Soul',
        slug: 'hollow-knight-steel-soul',
        description: 'Terminer le jeu en mode Steel Soul (une seule vie)',
        rules: 'Mode Steel Soul, 112% completion',
        creation_date: new Date('2025-06-05'),
        user_id: 6,
        game_id: 6,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Fall Guys 5 Wins Streak',
        slug: 'fall-guys-5-wins-streak',
        description: 'Remporter 5 épisodes consécutifs',
        rules: 'Pas de team games, solo uniquement',
        creation_date: new Date('2025-06-04'),
        user_id: 7,
        game_id: 7,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Hades Heat 32 Clear',
        slug: 'hades-heat-32-clear',
        description: 'Terminer une run avec 32 Heat minimum',
        rules: 'Peu importe l\'arme, 32+ Heat',
        creation_date: new Date('2025-06-03'),
        user_id: 8,
        game_id: 8,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Mario Moon Collector',
        slug: 'mario-moon-collector',
        description: 'Collecter 500 lunes en moins de 3 heures',
        rules: 'Chrono continu, post-game autorisé',
        creation_date: new Date('2025-06-02'),
        user_id: 2,
        game_id: 1,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Zelda Master Mode Lynel Hunt',
        slug: 'zelda-master-mode-lynel-hunt',
        description: 'Vaincre 10 Lynels en Master Mode',
        rules: 'Master Mode uniquement, armes de base',
        creation_date: new Date('2025-06-01'),
        user_id: 3,
        game_id: 2,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Elden Ring Level 1 Challenge',
        slug: 'elden-ring-level-1-challenge',
        description: 'Vaincre Radagon sans level up',
        rules: 'Rune Level 1, Wretch class uniquement',
        creation_date: new Date('2025-05-31'),
        user_id: 1,
        game_id: 3,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Hollow Knight Pantheon Master',
        slug: 'hollow-knight-pantheon-master',
        description: 'Terminer le Pantheon of Hallownest',
        rules: 'Pantheon 5 complet, tous les boss',
        creation_date: new Date('2025-05-30'),
        user_id: 4,
        game_id: 6,
        created_at: now,
        updated_at: now,
      },
    ]);

    // PARTICIPATIONS (20 participations au lieu de 2)
    await queryInterface.bulkInsert('participations', [
      {
        video_url: 'http://vid.io/mario-metro-alice',
        description: 'Ma run Metro Kingdom en 12min30',
        date_submit: new Date('2025-06-11'),
        user_id: 2,
        challenge_id: 1,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'http://vid.io/zelda-beasts-bob',
        description: 'Divine Beasts en 2h45, pas mal !',
        date_submit: new Date('2025-06-11'),
        user_id: 1,
        challenge_id: 2,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'http://vid.io/elden-bosses-charlie',
        description: 'No death run réussi niveau 42',
        date_submit: new Date('2025-06-10'),
        user_id: 4,
        challenge_id: 3,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'http://vid.io/cyberpunk-stealth-diana',
        description: 'Stealth parfait, aucune détection',
        date_submit: new Date('2025-06-10'),
        user_id: 5,
        challenge_id: 4,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'http://vid.io/among-detective-ethan',
        description: '5 parties parfaites consécutives',
        date_submit: new Date('2025-06-09'),
        user_id: 6,
        challenge_id: 5,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'http://vid.io/hollow-steel-fiona',
        description: 'Steel Soul 112% en 8h20',
        date_submit: new Date('2025-06-09'),
        user_id: 7,
        challenge_id: 6,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'http://vid.io/fall-guys-gabriel',
        description: '5 wins de suite en 1h12',
        date_submit: new Date('2025-06-08'),
        user_id: 8,
        challenge_id: 7,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'http://vid.io/hades-heat-helena',
        description: 'Heat 35 avec l\'épée de Zagreus',
        date_submit: new Date('2025-06-08'),
        user_id: 1,
        challenge_id: 8,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'http://vid.io/mario-moons-charlie',
        description: '500 lunes en 2h48, nouveau record !',
        date_submit: new Date('2025-06-07'),
        user_id: 3,
        challenge_id: 9,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'http://vid.io/zelda-lynels-diana',
        description: '10 Lynels Master Mode avec bâton',
        date_submit: new Date('2025-06-07'),
        user_id: 4,
        challenge_id: 10,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'http://vid.io/elden-level1-bob',
        description: 'Radagon Level 1 Wretch, 47 attempts',
        date_submit: new Date('2025-06-06'),
        user_id: 2,
        challenge_id: 11,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'http://vid.io/hollow-pantheon-ethan',
        description: 'Pantheon 5 clear après 200+ tries',
        date_submit: new Date('2025-06-06'),
        user_id: 5,
        challenge_id: 12,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'http://vid.io/mario-metro-fiona',
        description: 'Metro Kingdom speedrun 11min55',
        date_submit: new Date('2025-06-05'),
        user_id: 6,
        challenge_id: 1,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'http://vid.io/zelda-beasts-gabriel',
        description: 'Divine Beasts 2h32 new PB',
        date_submit: new Date('2025-06-05'),
        user_id: 7,
        challenge_id: 2,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'http://vid.io/elden-bosses-helena',
        description: 'No death boss rush niveau 48',
        date_submit: new Date('2025-06-04'),
        user_id: 8,
        challenge_id: 3,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'http://vid.io/cyberpunk-stealth-alice',
        description: 'The Pickup ghost mode réussi',
        date_submit: new Date('2025-06-04'),
        user_id: 1,
        challenge_id: 4,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'http://vid.io/among-detective-bob',
        description: 'Perfect detective streak x5',
        date_submit: new Date('2025-06-03'),
        user_id: 2,
        challenge_id: 5,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'http://vid.io/fall-guys-charlie',
        description: '5 couronnes consécutives en 58min',
        date_submit: new Date('2025-06-03'),
        user_id: 3,
        challenge_id: 7,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'http://vid.io/hades-heat-diana',
        description: 'Heat 33 avec les poings jumeaux',
        date_submit: new Date('2025-06-02'),
        user_id: 4,
        challenge_id: 8,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'http://vid.io/mario-moons-ethan',
        description: '500 lunes collectées en 2h55',
        date_submit: new Date('2025-06-02'),
        user_id: 5,
        challenge_id: 9,
        created_at: now,
        updated_at: now,
      },
    ]);

    await queryInterface.bulkInsert('challenge_votes', [
      { user_id: 2, challenge_id: 1, date_vote: new Date('2025-06-11'), created_at: now, updated_at: now },
      { user_id: 3, challenge_id: 1, date_vote: new Date('2025-06-11'), created_at: now, updated_at: now },
      { user_id: 4, challenge_id: 1, date_vote: new Date('2025-06-10'), created_at: now, updated_at: now },
      { user_id: 1, challenge_id: 2, date_vote: new Date('2025-06-11'), created_at: now, updated_at: now },
      { user_id: 3, challenge_id: 2, date_vote: new Date('2025-06-10'), created_at: now, updated_at: now },
      { user_id: 5, challenge_id: 2, date_vote: new Date('2025-06-10'), created_at: now, updated_at: now },
      { user_id: 1, challenge_id: 3, date_vote: new Date('2025-06-09'), created_at: now, updated_at: now },
      { user_id: 2, challenge_id: 3, date_vote: new Date('2025-06-09'), created_at: now, updated_at: now },
      { user_id: 6, challenge_id: 3, date_vote: new Date('2025-06-08'), created_at: now, updated_at: now },
      { user_id: 1, challenge_id: 4, date_vote: new Date('2025-06-08'), created_at: now, updated_at: now },
      { user_id: 3, challenge_id: 4, date_vote: new Date('2025-06-08'), created_at: now, updated_at: now },
      { user_id: 7, challenge_id: 4, date_vote: new Date('2025-06-07'), created_at: now, updated_at: now },
      { user_id: 2, challenge_id: 5, date_vote: new Date('2025-06-07'), created_at: now, updated_at: now },
      { user_id: 4, challenge_id: 5, date_vote: new Date('2025-06-07'), created_at: now, updated_at: now },
      { user_id: 8, challenge_id: 5, date_vote: new Date('2025-06-06'), created_at: now, updated_at: now },
      { user_id: 1, challenge_id: 6, date_vote: new Date('2025-06-06'), created_at: now, updated_at: now },
      { user_id: 3, challenge_id: 6, date_vote: new Date('2025-06-06'), created_at: now, updated_at: now },
      { user_id: 5, challenge_id: 6, date_vote: new Date('2025-06-05'), created_at: now, updated_at: now },
      { user_id: 2, challenge_id: 7, date_vote: new Date('2025-06-05'), created_at: now, updated_at: now },
      { user_id: 4, challenge_id: 7, date_vote: new Date('2025-06-05'), created_at: now, updated_at: now },
      { user_id: 6, challenge_id: 7, date_vote: new Date('2025-06-04'), created_at: now, updated_at: now },
      { user_id: 3, challenge_id: 8, date_vote: new Date('2025-06-04'), created_at: now, updated_at: now },
      { user_id: 5, challenge_id: 8, date_vote: new Date('2025-06-04'), created_at: now, updated_at: now },
      { user_id: 7, challenge_id: 8, date_vote: new Date('2025-06-03'), created_at: now, updated_at: now },
    ]);

    // PARTICIPATION_VOTES (32 votes au lieu de 2)
    await queryInterface.bulkInsert('participation_votes', [
      { user_id: 1, participation_id: 1, date_vote: new Date('2025-06-11'), created_at: now, updated_at: now },
      { user_id: 3, participation_id: 1, date_vote: new Date('2025-06-11'), created_at: now, updated_at: now },
      { user_id: 4, participation_id: 1, date_vote: new Date('2025-06-11'), created_at: now, updated_at: now },
      { user_id: 2, participation_id: 2, date_vote: new Date('2025-06-11'), created_at: now, updated_at: now },
      { user_id: 5, participation_id: 2, date_vote: new Date('2025-06-11'), created_at: now, updated_at: now },
      { user_id: 6, participation_id: 2, date_vote: new Date('2025-06-10'), created_at: now, updated_at: now },
      { user_id: 1, participation_id: 3, date_vote: new Date('2025-06-10'), created_at: now, updated_at: now },
      { user_id: 2, participation_id: 3, date_vote: new Date('2025-06-10'), created_at: now, updated_at: now },
      { user_id: 7, participation_id: 3, date_vote: new Date('2025-06-10'), created_at: now, updated_at: now },
      { user_id: 1, participation_id: 4, date_vote: new Date('2025-06-10'), created_at: now, updated_at: now },
      { user_id: 3, participation_id: 4, date_vote: new Date('2025-06-10'), created_at: now, updated_at: now },
      { user_id: 8, participation_id: 4, date_vote: new Date('2025-06-09'), created_at: now, updated_at: now },
      { user_id: 2, participation_id: 5, date_vote: new Date('2025-06-09'), created_at: now, updated_at: now },
      { user_id: 4, participation_id: 5, date_vote: new Date('2025-06-09'), created_at: now, updated_at: now },
      { user_id: 7, participation_id: 5, date_vote: new Date('2025-06-09'), created_at: now, updated_at: now },
      { user_id: 1, participation_id: 6, date_vote: new Date('2025-06-09'), created_at: now, updated_at: now },
      { user_id: 3, participation_id: 6, date_vote: new Date('2025-06-09'), created_at: now, updated_at: now },
      { user_id: 5, participation_id: 6, date_vote: new Date('2025-06-08'), created_at: now, updated_at: now },
      { user_id: 2, participation_id: 7, date_vote: new Date('2025-06-08'), created_at: now, updated_at: now },
      { user_id: 4, participation_id: 7, date_vote: new Date('2025-06-08'), created_at: now, updated_at: now },
      { user_id: 6, participation_id: 7, date_vote: new Date('2025-06-08'), created_at: now, updated_at: now },
      { user_id: 2, participation_id: 8, date_vote: new Date('2025-06-08'), created_at: now, updated_at: now },
      { user_id: 3, participation_id: 8, date_vote: new Date('2025-06-08'), created_at: now, updated_at: now },
      { user_id: 7, participation_id: 8, date_vote: new Date('2025-06-07'), created_at: now, updated_at: now },
      { user_id: 1, participation_id: 9, date_vote: new Date('2025-06-07'), created_at: now, updated_at: now },
      { user_id: 5, participation_id: 9, date_vote: new Date('2025-06-07'), created_at: now, updated_at: now },
      { user_id: 8, participation_id: 9, date_vote: new Date('2025-06-07'), created_at: now, updated_at: now },
      { user_id: 2, participation_id: 10, date_vote: new Date('2025-06-07'), created_at: now, updated_at: now },
      { user_id: 6, participation_id: 10, date_vote: new Date('2025-06-07'), created_at: now, updated_at: now },
      { user_id: 7, participation_id: 10, date_vote: new Date('2025-06-06'), created_at: now, updated_at: now },
      { user_id: 3, participation_id: 11, date_vote: new Date('2025-06-06'), created_at: now, updated_at: now },
      { user_id: 8, participation_id: 11, date_vote: new Date('2025-06-06'), created_at: now, updated_at: now },
    ]);

    console.log('✅ Seed completed');
  } catch (error) {
    console.error('❌ Seed failed:', error);
  } finally {
    await sequelize.close();
  }
}

seed();