import sequelize from '../../configs/sequelize';

async function seed() {
  const queryInterface = sequelize.getQueryInterface();
  const now = new Date();

  try {
    // USERS (8 utilisateurs au lieu de 2)
    await queryInterface.bulkInsert('users', [
      {
        username: 'Ragum',
        firstname: 'Nicolas',
        lastname: 'Hér',
        email: 'ragum@ragum.com',
        avatar: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        is_verified: true,
        password:
          '$argon2id$v=19$m=65536,t=3,p=4$1YwUreGA4cAvP8dGnJ6yJw$XYIjm4OdYufBVZwjGnaQaBZGtDZccogKBkf2Y0Yqn7s',
        created_at: now,
        updated_at: now,
      },
      {
        username: 'BicheVNR',
        firstname: 'Biche',
        lastname: 'VNR',
        email: 'biche@biche.com',
        avatar: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        is_verified: false,
        password: 'hashedPwd2',
        created_at: now,
        updated_at: now,
      },
      {
        username: 'BadHass',
        firstname: 'Bad',
        lastname: 'Hass',
        email: 'bad@bad.com',
        avatar: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        is_verified: true,
        password: 'hashedPwd3',
        created_at: now,
        updated_at: now,
      },
      {
        username: 'Le JM',
        firstname: 'Jean-Max',
        lastname: 'Z',
        email: 'jm@jm.com',
        avatar: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        is_verified: true,
        password: 'hashedPwd4',
        created_at: now,
        updated_at: now,
      },
      {
        username: 'MartinMatin',
        firstname: 'Martin',
        lastname: 'Flo',
        email: 'martin@martin.com',
        avatar: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        is_verified: false,
        password: 'hashedPwd5',
        created_at: now,
        updated_at: now,
      },
      {
        username: 'NonoLeRobot',
        firstname: 'Fiona',
        lastname: 'Bernard',
        email: 'fiona@fiona.com',
        avatar: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        is_verified: true,
        password: 'hashedPwd6',
        created_at: now,
        updated_at: now,
      },
      {
        username: 'xXx_D4rk_S4suk3_xXx',
        firstname: 'Gabriel',
        lastname: 'Petit',
        email: 'gabriel@gabriel.com',
        avatar: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        is_verified: true,
        password: 'hashedPwd7',
        created_at: now,
        updated_at: now,
      },
      {
        username: 'TitouanDu42',
        firstname: 'Helena',
        lastname: 'Roux',
        email: 'helena@helena.com',
        avatar: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        is_verified: false,
        password: 'hashedPwd8',
        created_at: now,
        updated_at: now,
      },
    ]);

    await queryInterface.bulkInsert('games', [
      {
        name: 'Super Mario Odyssey',
        slug: 'super-mario-odyssey',
        synopsis:
          "Mario part pour une grande aventure en 3D à travers le monde et utilise ses incroyables nouvelles capacités pour collecter des lunes et alimenter son vaisseau, l'Odyssey.",
        release_date: new Date('2017-10-27'),
        editor: 'Nintendo',
        developper: 'Nintendo EPD',
        game_cover:
          'https://guyane.microforce.biz/11030-large_default/nintendo-jeu-super-mario-odyssey-nintendo-switch.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'The Legend of Zelda: Breath of the Wild',
        slug: 'zelda-breath-of-the-wild',
        synopsis:
          'Plongez dans un monde de découvertes, d’exploration et d’aventure dans cette épopée en monde ouvert sur Nintendo Switch et Wii U.',
        release_date: new Date('2017-03-03'),
        editor: 'Nintendo',
        developper: 'Nintendo EPD',
        game_cover:
          'https://e-writers.fr/wp-content/uploads/2022/03/zelda-botw-artwork-link-chateau-et-plaine-hyrule-945x640.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Elden Ring',
        slug: 'elden-ring',
        synopsis:
          'Levez-vous, Sans-éclat, et laissez-vous guider par la grâce pour brandir le pouvoir de l’Elden Ring et devenir Seigneur de l’Elden dans l’Entre-terre.',
        release_date: new Date('2022-02-25'),
        editor: 'Bandai Namco Entertainment',
        developper: 'FromSoftware',
        game_cover:
          'https://image.api.playstation.com/vulcan/ap/rnd/202110/2000/phvVT0qZfcRms5qDAk0SI3CM.png',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Cyberpunk 2077',
        slug: 'cyberpunk-2077',
        synopsis:
          'Une aventure en monde ouvert, pleine d’action, dans Night City, une mégalopole obsédée par le pouvoir, le glamour et les modifications corporelles.',
        release_date: new Date('2020-12-10'),
        editor: 'CD Projekt',
        developper: 'CD Projekt RED',
        game_cover:
          'https://press.cdprojektred.com/_next/image?url=https%3A%2F%2Fcdn-l-press.cdprojektred.com%2Fnews%2F6fdf182c20052b6a28cac8d0e61f28f0111755897f9833d1.png&w=1920&q=75',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Among Us',
        slug: 'among-us',
        synopsis:
          'Jouez en ligne ou en réseau local avec 4 à 15 joueurs pour tenter de préparer votre vaisseau spatial au décollage.',
        release_date: new Date('2018-06-15'),
        editor: 'InnerSloth',
        developper: 'InnerSloth',
        game_cover: 'https://sm.ign.com/t/ign_fr/cover/a/among-us/among-us_fgvp.600.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Hollow Knight',
        slug: 'hollow-knight',
        synopsis:
          'Tracez votre propre chemin dans Hollow Knight ! Une aventure épique à travers un vaste royaume en ruines peuplé d’insectes et de héros.',
        release_date: new Date('2017-02-24'),
        editor: 'Team Cherry',
        developper: 'Team Cherry',
        game_cover:
          'https://image.api.playstation.com/vulcan/img/rnd/202010/1520/7XWcd2Kg44o1IzyY1L7czyyS.png',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Fall Guys',
        slug: 'fall-guys',
        synopsis:
          'Fall Guys est un jeu multijoueur festif réunissant jusqu’à 60 joueurs dans une course chaotique tous contre tous.',
        release_date: new Date('2020-08-04'),
        editor: 'Devolver Digital',
        developper: 'Mediatonic',
        game_cover: 'https://www.memorypc.fr/thumbnail/5c/25/93/1712144912/fall-guys_650x365.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Hades',
        slug: 'hades',
        synopsis:
          'Défiez le dieu de la mort en vous frayant un chemin hors des Enfers dans ce dungeon crawler rogue-like.',
        release_date: new Date('2020-09-17'),
        editor: 'Supergiant Games',
        developper: 'Supergiant Games',
        game_cover: 'https://cdn2.unrealengine.com/hades-wallpaper-01-1920x1079-2edc605bbf52.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'God of War (2018)',
        slug: 'god-of-war-2018',
        synopsis:
          'Un voyage épique de Kratos et son fils Atreus dans les royaumes nordiques mythologiques.',
        release_date: new Date('2018-04-20'),
        editor: 'Sony Interactive Entertainment',
        developper: 'Santa Monica Studio',
        game_cover: 'https://upload.wikimedia.org/wikipedia/en/a/a7/God_of_War_4_cover.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'The Witcher 3: Wild Hunt',
        slug: 'the-witcher-3-wild-hunt',
        synopsis:
          'Incarnez Geralt, un chasseur de monstres, dans un monde ouvert plein de quêtes épiques et de décisions morales.',
        release_date: new Date('2015-05-19'),
        editor: 'CD Projekt',
        developper: 'CD Projekt RED',
        game_cover: 'https://upload.wikimedia.org/wikipedia/en/0/0c/Witcher_3_cover_art.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Minecraft',
        slug: 'minecraft',
        synopsis:
          'Explorez des mondes générés aléatoirement et construisez tout ce que vous pouvez imaginer.',
        release_date: new Date('2011-11-18'),
        editor: 'Mojang Studios',
        developper: 'Mojang Studios',
        game_cover:
          'https://image.api.playstation.com/vulcan/ap/rnd/202407/0401/670c294ded3baf4fa11068db2ec6758c63f7daeb266a35a1.png',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Celeste',
        slug: 'celeste',
        synopsis:
          'Aidez Madeline à escalader la montagne Celeste dans ce jeu de plateforme acclamé par la critique.',
        release_date: new Date('2018-01-25'),
        editor: 'Matt Makes Games',
        developper: 'Matt Makes Games',
        game_cover:
          'https://www.nintendo.com/eu/media/images/10_share_images/games_15/nintendo_switch_download_software_1/H2x1_NSwitchDS_Celeste_image1600w.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'DOOM Eternal',
        slug: 'doom-eternal',
        synopsis:
          'Battez-vous à travers les hordes démoniaques dans ce jeu de tir à la première personne frénétique.',
        release_date: new Date('2020-03-20'),
        editor: 'Bethesda Softworks',
        developper: 'id Software',
        game_cover:
          'https://www.nintendo.com/eu/media/images/10_share_images/games_15/nintendo_switch_4/H2x1_NSwitch_DoomEternal_image1600w.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Among Trees',
        slug: 'among-trees',
        synopsis: 'Un jeu de survie relaxant dans une forêt magnifique et sauvage.',
        release_date: new Date('2019-10-18'),
        editor: 'Bugs After Coffee',
        developper: 'FJRD Interactive',
        game_cover:
          'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/897730/header.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Ori and the Will of the Wisps',
        slug: 'ori-and-the-will-of-the-wisps',
        synopsis: 'Un jeu de plateforme et d’aventure à l’esthétique magnifique et émouvante.',
        release_date: new Date('2020-03-11'),
        editor: 'Xbox Game Studios',
        developper: 'Moon Studios',
        game_cover:
          'https://www.jeuxvideo-live.com/wp-content/uploads/jvl/2022/07/ori-and-the-will-of-the-wisp-365x200.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Stardew Valley',
        slug: 'stardew-valley',
        synopsis:
          'Gérez votre ferme, explorez la ville et développez des relations dans ce RPG agricole charmant.',
        release_date: new Date('2016-02-26'),
        editor: 'ConcernedApe',
        developper: 'ConcernedApe',
        game_cover:
          'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/413150/capsule_616x353.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Animal Crossing: New Horizons',
        slug: 'animal-crossing-new-horizons',
        synopsis:
          'Créez la vie de vos rêves sur une île déserte et construisez votre communauté dans ce simulateur de vie relaxant.',
        release_date: new Date('2020-03-20'),
        editor: 'Nintendo',
        developper: 'Nintendo EPD',
        game_cover:
          'https://upload.wikimedia.org/wikipedia/en/a/a4/Animal_crossing_pocket_camp_art.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Ghost of Tsushima',
        slug: 'ghost-of-tsushima',
        synopsis:
          'Incarnez un samouraï lors de l’invasion mongole du Japon dans ce jeu d’action-aventure en monde ouvert.',
        release_date: new Date('2020-07-17'),
        editor: 'Sony Interactive Entertainment',
        developper: 'Sucker Punch Productions',
        game_cover: 'https://m.media-amazon.com/images/I/81brsbCn-6L._UF1000,1000_QL80_.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Red Dead Redemption 2',
        slug: 'red-dead-redemption-2',
        synopsis:
          'Explorez l’Amérique de la fin du 19e siècle dans ce western épique en monde ouvert.',
        release_date: new Date('2018-10-26'),
        editor: 'Rockstar Games',
        developper: 'Rockstar Studios',
        game_cover: 'https://upload.wikimedia.org/wikipedia/en/4/44/Red_Dead_Redemption_II.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Fortnite',
        slug: 'fortnite',
        synopsis:
          'Un battle royale en ligne ultra-populaire où 100 joueurs s’affrontent pour être le dernier survivant.',
        release_date: new Date('2017-07-21'),
        editor: 'Epic Games',
        developper: 'Epic Games',
        game_cover:
          'https://www.geeklifeblog.com/wp-content/uploads/2021/09/18br-lineup-social-social-1920x1080-98b108d7ddfb.jpeg',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Valorant',
        slug: 'valorant',
        synopsis:
          'Un shooter tactique 5v5 en équipe, mélangeant tir précis et compétences uniques.',
        release_date: new Date('2020-06-02'),
        editor: 'Riot Games',
        developper: 'Riot Games',
        game_cover: 'https://livecards.net/i/51296.png',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'League of Legends',
        slug: 'league-of-legends',
        synopsis:
          'Un MOBA très populaire où deux équipes s’affrontent pour détruire la base ennemie.',
        release_date: new Date('2009-10-27'),
        editor: 'Riot Games',
        developper: 'Riot Games',
        game_cover: 'https://www.pedagojeux.fr/wp-content/uploads/2019/11/1280x720_LoL.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Minecraft Dungeons',
        slug: 'minecraft-dungeons',
        synopsis: 'Un dungeon crawler dans l’univers Minecraft, plein d’action et de combats.',
        release_date: new Date('2020-05-26'),
        editor: 'Xbox Game Studios',
        developper: 'Mojang Studios',
        game_cover:
          'https://www.nintendo.com/eu/media/images/10_share_images/games_15/nintendo_switch_download_software_1/H2x1_NSwitchDS_MinecraftDungeons.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'The Last of Us Part II',
        slug: 'the-last-of-us-part-ii',
        synopsis:
          'Un jeu d’action-aventure intense racontant une histoire émotionnelle dans un monde post-apocalyptique.',
        release_date: new Date('2020-06-19'),
        editor: 'Sony Interactive Entertainment',
        developper: 'Naughty Dog',
        game_cover: 'https://m.media-amazon.com/images/I/71DLcVdoPTL.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Resident Evil Village',
        slug: 'resident-evil-village',
        synopsis:
          'Survivez à une horreur intense dans un village mystérieux plein de créatures terrifiantes.',
        release_date: new Date('2021-05-07'),
        editor: 'Capcom',
        developper: 'Capcom',
        game_cover:
          'https://cdn.dlcompare.com/game_tetiere/upload/gameimage/file/2c75-resident_evil_village.jpeg.webp',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Dark Souls III',
        slug: 'dark-souls-iii',
        synopsis: 'Un RPG sombre et difficile, où chaque combat est un défi.',
        release_date: new Date('2016-04-12'),
        editor: 'Bandai Namco Entertainment',
        developper: 'FromSoftware',
        game_cover:
          'https://image.api.playstation.com/cdn/EP0700/CUSA03365_00/OFMeAw2KhrdaEZAjW1f3tCIXbogkLpTC.png',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Animal Crossing: Pocket Camp',
        slug: 'animal-crossing-pocket-camp',
        synopsis:
          'Une version mobile d’Animal Crossing où vous gérez un camping plein d’amis animaux.',
        release_date: new Date('2017-11-21'),
        editor: 'Nintendo',
        developper: 'Nintendo EPD',
        game_cover: 'https://cdn.mgig.fr/2024/10/mga-ff5c2180-w375-w1500-w750_accroche.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Rocket League',
        slug: 'rocket-league',
        synopsis: 'Un jeu hybride mêlant football et voitures propulsées à toute vitesse.',
        release_date: new Date('2015-07-07'),
        editor: 'Psyonix',
        developper: 'Psyonix',
        game_cover:
          'https://upload.wikimedia.org/wikipedia/commons/e/e0/Rocket_League_coverart.jpg',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Cuphead',
        slug: 'cuphead',
        synopsis: 'Un run & gun à l’ancienne avec un style dessin animé des années 1930.',
        release_date: new Date('2017-09-29'),
        editor: 'Studio MDHR',
        developper: 'Studio MDHR',
        game_cover:
          'https://image.api.playstation.com/vulcan/img/cfn/11307fd0s0uyV-ba4dy5E9qskf6CIntl28sAerYTFbYC7vPUBrfgp7zokliHVbVoJ5ghylOBamo2Q2i5pbEYxQKFnSsiLHaY.png',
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
        rules: "Peu importe l'arme, 32+ Heat",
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
      {
        title: 'Challenge Super Mario Odyssey',
        slug: 'challenge-super-mario-odyssey',
        description: 'Complétez sans subir de dégâts.',
        rules: 'Pas de mort autorisée',
        creation_date: now,
        user_id: 1,
        game_id: 1,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge The Legend of Zelda: Breath of the Wild',
        slug: 'challenge-zelda-breath-of-the-wild',
        description: 'Récupérez tous les objets secrets du niveau.',
        rules: 'Temps limite de 20 minutes',
        creation_date: now,
        user_id: 2,
        game_id: 2,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge Elden Ring',
        slug: 'challenge-elden-ring',
        description: 'Finissez le jeu en mode difficile.',
        rules: 'Multijoueur interdit',
        creation_date: now,
        user_id: 3,
        game_id: 3,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge Cyberpunk 2077',
        slug: 'challenge-cyberpunk-2077',
        description: 'Battez un boss avec des conditions spéciales.',
        rules: 'Mode Hardcore requis',
        creation_date: now,
        user_id: 4,
        game_id: 4,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge Among Us',
        slug: 'challenge-among-us',
        description: 'Utilisez uniquement les capacités de base.',
        rules: 'Jouer en difficulté maximale',
        creation_date: now,
        user_id: 5,
        game_id: 5,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge Hollow Knight',
        slug: 'challenge-hollow-knight',
        description: "Résolvez toutes les énigmes d'une zone.",
        rules: 'Utilisez uniquement les objets de base',
        creation_date: now,
        user_id: 6,
        game_id: 6,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge Fall Guys',
        slug: 'challenge-fall-guys',
        description: 'Terminez un niveau avec un score parfait.',
        rules: 'Pas de sprint autorisé',
        creation_date: now,
        user_id: 7,
        game_id: 7,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge Hades',
        slug: 'challenge-hades',
        description: 'Partez à la chasse aux collectibles rares.',
        rules: 'Aucun dégât reçu',
        creation_date: now,
        user_id: 8,
        game_id: 8,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge God of War (2018)',
        slug: 'challenge-god-of-war-2018',
        description: 'Terminez la mission sans utiliser d’armes.',
        rules: 'Interdiction de sauvegarde',
        creation_date: now,
        user_id: 1,
        game_id: 9,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge The Witcher 3: Wild Hunt',
        slug: 'challenge-the-witcher-3-wild-hunt',
        description: 'Complétez sans subir de dégâts.',
        rules: 'Pas de mort autorisée',
        creation_date: now,
        user_id: 2,
        game_id: 10,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge Minecraft',
        slug: 'challenge-minecraft',
        description: 'Récupérez tous les objets secrets du niveau.',
        rules: 'Temps limite de 20 minutes',
        creation_date: now,
        user_id: 3,
        game_id: 11,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge DOOM Eternal',
        slug: 'challenge-doom-eternal',
        description: 'Battez un boss avec des conditions spéciales.',
        rules: 'Mode Hardcore requis',
        creation_date: now,
        user_id: 5,
        game_id: 13,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge Among Trees',
        slug: 'challenge-among-trees',
        description: 'Utilisez uniquement les capacités de base.',
        rules: 'Jouer en difficulté maximale',
        creation_date: now,
        user_id: 6,
        game_id: 14,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge Ori and the Will of the Wisps',
        slug: 'challenge-ori-and-the-will-of-the-wisps',
        description: "Résolvez toutes les énigmes d'une zone.",
        rules: 'Utilisez uniquement les objets de base',
        creation_date: now,
        user_id: 7,
        game_id: 15,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge Stardew Valley',
        slug: 'challenge-stardew-valley',
        description: 'Terminez un niveau avec un score parfait.',
        rules: 'Pas de sprint autorisé',
        creation_date: now,
        user_id: 8,
        game_id: 16,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge Animal Crossing: New Horizons',
        slug: 'challenge-animal-crossing-new-horizons',
        description: 'Partez à la chasse aux collectibles rares.',
        rules: 'Aucun dégât reçu',
        creation_date: now,
        user_id: 1,
        game_id: 17,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge Ghost of Tsushima',
        slug: 'challenge-ghost-of-tsushima',
        description: 'Terminez la mission sans utiliser d’armes.',
        rules: 'Interdiction de sauvegarde',
        creation_date: now,
        user_id: 2,
        game_id: 18,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge Red Dead Redemption 2',
        slug: 'challenge-red-dead-redemption-2',
        description: 'Complétez sans subir de dégâts.',
        rules: 'Pas de mort autorisée',
        creation_date: now,
        user_id: 3,
        game_id: 19,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge Fortnite',
        slug: 'challenge-fortnite',
        description: 'Récupérez tous les objets secrets du niveau.',
        rules: 'Temps limite de 20 minutes',
        creation_date: now,
        user_id: 4,
        game_id: 20,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge Valorant',
        slug: 'challenge-valorant',
        description: 'Finissez le jeu en mode difficile.',
        rules: 'Multijoueur interdit',
        creation_date: now,
        user_id: 5,
        game_id: 21,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge League of Legends',
        slug: 'challenge-league-of-legends',
        description: 'Battez un boss avec des conditions spéciales.',
        rules: 'Mode Hardcore requis',
        creation_date: now,
        user_id: 6,
        game_id: 22,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge Minecraft Dungeons',
        slug: 'challenge-minecraft-dungeons',
        description: 'Utilisez uniquement les capacités de base.',
        rules: 'Jouer en difficulté maximale',
        creation_date: now,
        user_id: 7,
        game_id: 23,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge The Last of Us Part II',
        slug: 'challenge-the-last-of-us-part-ii',
        description: "Résolvez toutes les énigmes d'une zone.",
        rules: 'Utilisez uniquement les objets de base',
        creation_date: now,
        user_id: 8,
        game_id: 24,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge Resident Evil Village',
        slug: 'challenge-resident-evil-village',
        description: 'Terminez un niveau avec un score parfait.',
        rules: 'Pas de sprint autorisé',
        creation_date: now,
        user_id: 1,
        game_id: 25,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge Dark Souls III',
        slug: 'challenge-dark-souls-iii',
        description: 'Partez à la chasse aux collectibles rares.',
        rules: 'Aucun dégât reçu',
        creation_date: now,
        user_id: 2,
        game_id: 26,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge Animal Crossing: Pocket Camp',
        slug: 'challenge-animal-crossing-pocket-camp',
        description: 'Terminez la mission sans utiliser d’armes.',
        rules: 'Interdiction de sauvegarde',
        creation_date: now,
        user_id: 3,
        game_id: 27,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge Rocket League',
        slug: 'challenge-rocket-league',
        description: 'Complétez sans subir de dégâts.',
        rules: 'Pas de mort autorisée',
        creation_date: now,
        user_id: 4,
        game_id: 28,
        created_at: now,
        updated_at: now,
      },
      {
        title: 'Challenge Cuphead',
        slug: 'challenge-cuphead',
        description: 'Récupérez tous les objets secrets du niveau.',
        rules: 'Temps limite de 20 minutes',
        creation_date: now,
        user_id: 5,
        game_id: 29,
        created_at: now,
        updated_at: now,
      },
    ]);

    // PARTICIPATIONS (20 participations au lieu de 2)
    await queryInterface.bulkInsert('participations', [
      {
        video_url: 'https://www.youtube.com/watch?v=kK_LJ9qgPnw',
        description: 'Ma run Metro Kingdom en 12min30',
        date_submit: new Date('2025-06-11'),
        user_id: 2,
        challenge_id: 1,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'https://www.youtube.com/watch?v=QyMweY7Luc0',
        description: 'Divine Beasts en 1h26, pas mal !',
        date_submit: new Date('2025-06-11'),
        user_id: 1,
        challenge_id: 2,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'https://www.youtube.com/watch?v=GpHPfZa8mDk',
        description: 'No death run réussi niveau 42',
        date_submit: new Date('2025-06-10'),
        user_id: 4,
        challenge_id: 3,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'https://www.youtube.com/watch?v=xWKPzNsQMyQ',
        description: 'Stealth parfait, aucune détection',
        date_submit: new Date('2025-06-10'),
        user_id: 5,
        challenge_id: 4,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'https://www.youtube.com/watch?v=zuf-Pw-60UA',
        description: '5 parties parfaites consécutives',
        date_submit: new Date('2025-06-09'),
        user_id: 6,
        challenge_id: 5,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'https://www.youtube.com/watch?v=wN0TZpuIwr4',
        description: 'Steel Soul 112% en 2h59',
        date_submit: new Date('2025-06-09'),
        user_id: 7,
        challenge_id: 6,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'https://www.youtube.com/watch?v=2RIX8QH56lc',
        description: '5 wins de suite en 1h12',
        date_submit: new Date('2025-06-08'),
        user_id: 8,
        challenge_id: 7,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'https://www.youtube.com/watch?v=vYrc4d5Fs4U',
        description: "Heat 35 avec l'épée de Zagreus",
        date_submit: new Date('2025-06-08'),
        user_id: 1,
        challenge_id: 8,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'https://www.youtube.com/watch?v=qQLd6ZX7Sww',
        description: '880 lunes en 7h07, nouveau record !',
        date_submit: new Date('2025-06-07'),
        user_id: 3,
        challenge_id: 9,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'https://www.youtube.com/watch?v=KzeiGEmU45I',
        description: '10 Lynels Master Mode avec bâton',
        date_submit: new Date('2025-06-07'),
        user_id: 4,
        challenge_id: 10,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'https://www.youtube.com/watch?v=9qrkhm2V0FQ',
        description: 'Radagon Level 1 Wretch, 47 attempts',
        date_submit: new Date('2025-06-06'),
        user_id: 2,
        challenge_id: 11,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'https://www.youtube.com/watch?v=yfsdE0hf5PA',
        description: 'Pantheon 5 clear après 200+ tries',
        date_submit: new Date('2025-06-06'),
        user_id: 5,
        challenge_id: 12,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'https://www.youtube.com/watch?v=6hg1bY_qwaA',
        description: 'Metro Kingdom speedrun 4min27',
        date_submit: new Date('2025-06-05'),
        user_id: 6,
        challenge_id: 1,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'https://www.youtube.com/watch?v=pe2fI23q0_I',
        description: 'Divine Beasts 3h42 new PB',
        date_submit: new Date('2025-06-05'),
        user_id: 7,
        challenge_id: 2,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'https://www.youtube.com/watch?v=GpHPfZa8mDk',
        description: 'No death boss rush niveau 48',
        date_submit: new Date('2025-06-04'),
        user_id: 8,
        challenge_id: 3,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'https://www.youtube.com/watch?v=_Gib-QUgkJY',
        description: 'The Pickup ghost mode réussi',
        date_submit: new Date('2025-06-04'),
        user_id: 1,
        challenge_id: 4,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'https://www.youtube.com/watch?v=Xo6GyeO5yZ0',
        description: 'Perfect detective streak x5',
        date_submit: new Date('2025-06-03'),
        user_id: 2,
        challenge_id: 5,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'https://www.youtube.com/watch?v=EupeYZT84EI',
        description: '5 couronnes consécutives en 58min',
        date_submit: new Date('2025-06-03'),
        user_id: 3,
        challenge_id: 7,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'https://www.youtube.com/watch?v=izRqpUMun10',
        description: 'Heat 33 avec les poings jumeaux',
        date_submit: new Date('2025-06-02'),
        user_id: 4,
        challenge_id: 8,
        created_at: now,
        updated_at: now,
      },
      {
        video_url: 'https://www.youtube.com/watch?v=WZ2q21olSew',
        description: '500 lunes collectées en 2h55',
        date_submit: new Date('2025-06-02'),
        user_id: 5,
        challenge_id: 9,
        created_at: now,
        updated_at: now,
      },
    ]);

    await queryInterface.bulkInsert('challenge_votes', [
      {
        user_id: 2,
        challenge_id: 1,
        date_vote: new Date('2025-06-11'),
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 3,
        challenge_id: 1,
        date_vote: new Date('2025-06-11'),
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 4,
        challenge_id: 1,
        date_vote: new Date('2025-06-10'),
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
      {
        user_id: 3,
        challenge_id: 2,
        date_vote: new Date('2025-06-10'),
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 2,
        challenge_id: 3,
        date_vote: new Date('2025-06-09'),
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 6,
        challenge_id: 3,
        date_vote: new Date('2025-06-08'),
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 1,
        challenge_id: 4,
        date_vote: new Date('2025-06-08'),
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 2,
        challenge_id: 5,
        date_vote: new Date('2025-06-07'),
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 8,
        challenge_id: 5,
        date_vote: new Date('2025-06-06'),
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 1,
        challenge_id: 6,
        date_vote: new Date('2025-06-06'),
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 3,
        challenge_id: 6,
        date_vote: new Date('2025-06-06'),
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 5,
        challenge_id: 6,
        date_vote: new Date('2025-06-05'),
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 2,
        challenge_id: 7,
        date_vote: new Date('2025-06-05'),
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 5,
        challenge_id: 8,
        date_vote: new Date('2025-06-04'),
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 7,
        challenge_id: 8,
        date_vote: new Date('2025-06-03'),
        created_at: now,
        updated_at: now,
      },
    ]);

    // PARTICIPATION_VOTES (32 votes au lieu de 2)
    await queryInterface.bulkInsert('participation_votes', [
      {
        user_id: 1,
        participation_id: 1,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 3,
        participation_id: 1,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 4,
        participation_id: 1,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 2,
        participation_id: 2,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 5,
        participation_id: 2,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 6,
        participation_id: 2,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 1,
        participation_id: 3,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 2,
        participation_id: 3,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 7,
        participation_id: 3,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 1,
        participation_id: 4,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 3,
        participation_id: 4,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 8,
        participation_id: 4,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 2,
        participation_id: 5,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 4,
        participation_id: 5,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 7,
        participation_id: 5,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 1,
        participation_id: 6,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 3,
        participation_id: 6,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 5,
        participation_id: 6,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 2,
        participation_id: 7,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 4,
        participation_id: 7,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 6,
        participation_id: 7,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 2,
        participation_id: 8,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 3,
        participation_id: 8,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 7,
        participation_id: 8,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 1,
        participation_id: 9,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 5,
        participation_id: 9,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 8,
        participation_id: 9,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 2,
        participation_id: 10,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 6,
        participation_id: 10,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 7,
        participation_id: 10,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 3,
        participation_id: 11,
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 8,
        participation_id: 11,
        created_at: now,
        updated_at: now,
      },
    ]);

    // FOLLOWS (quelques relations pour tester)
    await queryInterface.bulkInsert('follows', [
      {
        follower_id: 1, // Ragum follow Biche
        following_id: 2,
        created_at: now,
        updated_at: now,
      },
      {
        follower_id: 1, // Ragum follow BadHass
        following_id: 3,
        created_at: now,
        updated_at: now,
      },
      {
        follower_id: 2, // Biche follow Ragum
        following_id: 1,
        created_at: now,
        updated_at: now,
      },
      {
        follower_id: 3, // BadHass follow Le JM
        following_id: 4,
        created_at: now,
        updated_at: now,
      },
      {
        follower_id: 4, // Le JM follow Ragum
        following_id: 1,
        created_at: now,
        updated_at: now,
      },
      {
        follower_id: 5, // MartinMatin follow tout le monde
        following_id: 1,
        created_at: now,
        updated_at: now,
      },
      {
        follower_id: 5,
        following_id: 2,
        created_at: now,
        updated_at: now,
      },
      {
        follower_id: 5,
        following_id: 3,
        created_at: now,
        updated_at: now,
      },
      {
        follower_id: 5,
        following_id: 4,
        created_at: now,
        updated_at: now,
      },
      {
        follower_id: 6, // NonoLeRobot follow xXx_D4rk_S4suk3_xXx
        following_id: 7,
        created_at: now,
        updated_at: now,
      },
      {
        follower_id: 7, // Sasuke follow Helena
        following_id: 8,
        created_at: now,
        updated_at: now,
      },
    ]);

    await queryInterface.bulkInsert('groups', [
      {
        name: 'Les Tryharders du Dimanche',
        description: 'Un groupe pour ceux qui codent tard, mal, mais avec passion.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Les Bug Hunters',
        description: 'Ici on ne crée pas de bugs… on les collectionne.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'NoScope Academy',
        description: 'On ne vise jamais, mais on touche toujours (en rêve).',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Les Farmeurs Anonymes',
        description: 'Une passion pour les loots inutiles mais brillants.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Alt+F4 Crew',
        description: 'On ragequit, mais avec élégance.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Clash of Noobs',
        description: 'Un clan où la stratégie n’a jamais été une option.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Les Survivants de Dark Souls',
        description: 'Un groupe pour ceux qui aiment souffrir volontairement.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'AFK Champions',
        description: 'On n’est jamais là, mais on est premiers quand même.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Camping Simulator',
        description: 'Snipers et campeurs bien planqués depuis 2003.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Pikachu Gang',
        description: 'Électrisés par la victoire (et les memes).',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Rage Quitters United',
        description: 'CTRL + ALT + SUPPR notre devise.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Serveur RP en carton',
        description: 'Roleplay de qualité douteuse, mais assumée.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'GTA Vélib Gang',
        description: 'On vole des vélos, pas des vies.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'League of Salt',
        description: 'Plus de sel que de skill.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Battle Royale des Légendes',
        description: 'Un groupe pour les vrais Apex Legends (ou presque).',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Minecraft Builders Syndicate',
        description: 'Bloc par bloc, on fait du chef-d’œuvre.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Les Platines de Bronze',
        description: 'On est classés haut, mais pas dans la tête.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Tetris Warriors',
        description: 'Empiler les blocs, empiler les skills.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Among Sus',
        description: 'On est tous imposteurs ici.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Speedrun Café',
        description: 'Boire un café en finissant un jeu à 300% en 12 minutes.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'VR ou Rien',
        description: 'La vraie vie commence à 90Hz.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Le Joy-Con Drift Club',
        description: 'On vise pas droit, mais c’est pas notre faute.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Les Mauvais Perdants',
        description: 'On perd souvent, mais on crie plus fort.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'NPC Appreciation Society',
        description: 'Parce que même les PNJ méritent de l’amour.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Guildes Sans Avenir',
        description: 'On se crée, on recrute, on disparaît.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Fortnite Philosophes',
        description: 'Construire vite, penser lentement.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Console Wars Veterans',
        description: 'PS5, Xbox, Switch ? Oui.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: '1HP Club',
        description: 'Toujours vivant, mais pour combien de temps ?',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Fall Guys Forever',
        description: 'Tomber avec style.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: '404 Skill Not Found',
        description: 'L’erreur est humaine. Nous aussi.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Les Rétro Gamers énervés',
        description: 'C’était mieux avant. Vraiment.',
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
    await queryInterface.bulkInsert('group_members', [
      { user_id: 1, group_id: 1, created_at: new Date(), updated_at: new Date() },
      { user_id: 2, group_id: 1, created_at: new Date(), updated_at: new Date() },
      { user_id: 3, group_id: 2, created_at: new Date(), updated_at: new Date() },
      { user_id: 4, group_id: 2, created_at: new Date(), updated_at: new Date() },
      { user_id: 5, group_id: 3, created_at: new Date(), updated_at: new Date() },
      { user_id: 6, group_id: 3, created_at: new Date(), updated_at: new Date() },
      { user_id: 7, group_id: 4, created_at: new Date(), updated_at: new Date() },
      { user_id: 8, group_id: 4, created_at: new Date(), updated_at: new Date() },
    ]);

    console.log('✅ Seed completed');
  } catch (error) {
    console.error('❌ Seed failed:', error);
  } finally {
    await sequelize.close();
  }
}

seed();
