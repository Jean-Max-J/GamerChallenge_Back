

BEGIN;

DROP TABLE IF EXISTS "users", "games", "genres", "platforms", "challenges", "participations", "vote_challenges", "vote_participations", "game_genres", "game_platforms";


-- Table des utilisateurs


CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  pseudo VARCHAR(255) NOT NULL,
  firtsname VARCHAR(255) NOT NULL,
  lastname VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  password VARCHAR(255) NOT NULL,
  registration TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Table des jeux
CREATE TABLE games (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE,
  slug VARCHAR(255) NOT NULL,
  synopsis TEXT,
  release_date TIMESTAMP NOT NULL,
  editor VARCHAR(255),
  developper VARCHAR(255)
);

-- Table des genres
CREATE TABLE genres (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE
);

-- Table des plateformes
CREATE TABLE platforms (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE
);

-- Table des challenges
CREATE TABLE challenges (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL UNIQUE,
  slug VARCHAR(255) NOT NULL,
  description TEXT,
  rules TEXT NOT NULL,
  creation_date TIMESTAMP NOT NULL,
  userId INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  gameId INTEGER NOT NULL REFERENCES games(id) ON DELETE CASCADE
);

-- Table des participations
CREATE TABLE participations (
  id SERIAL PRIMARY KEY,
  video_url VARCHAR(255) NOT NULL,
  description TEXT,
  date_submit TIMESTAMP NOT NULL,
  userId INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  challengeId INTEGER NOT NULL REFERENCES challenges(id) ON DELETE CASCADE
);

-- Table des votes sur les challenges
CREATE TABLE vote_challenges (
  id SERIAL PRIMARY KEY,
  userId INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  challengeId INTEGER NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
  date_vote TIMESTAMP NOT NULL
);

-- Table des votes sur les participations
CREATE TABLE vote_participations (
  id SERIAL PRIMARY KEY,
  userId INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  participationId INTEGER NOT NULL REFERENCES participations(id) ON DELETE CASCADE,
  date_vote TIMESTAMP NOT NULL
);

-- Tables de jointure pour les relations N-N
CREATE TABLE game_genres (
  gameId INTEGER NOT NULL REFERENCES games(id) ON DELETE CASCADE,
  genreId INTEGER NOT NULL REFERENCES genres(id) ON DELETE CASCADE,
  PRIMARY KEY (gameId, genreId)
);

CREATE TABLE game_platforms (
  gameId INTEGER NOT NULL REFERENCES games(id) ON DELETE CASCADE,
  plateformeId INTEGER NOT NULL REFERENCES plateformes(id) ON DELETE CASCADE,
  PRIMARY KEY (gameId, plateformeId)
);

CREATE TABLE comment(
  id SERIAL PRIMARY KEY,
  content TEXT NOT NULL,
  userId INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  date_comment TIMESTAMP NOT NULL DEFAULT NOW(),
);
 

COMMIT;