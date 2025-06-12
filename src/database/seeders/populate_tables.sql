-- Exemples de données pour démarrer
-- Utilisateurs

BEGIN;

INSERT INTO users (pseudo, firtsname, lastname, email, is_verified, password)
VALUES
  ('alice', 'Alice', 'Dupont', 'alice@example.com', TRUE, 'hashedPwd1'),
  ('bob', 'Bob', 'Martin', 'bob@example.com', FALSE, 'hashedPwd2');

-- Jeux
INSERT INTO games (name, slug, synopsis, release_date, editor, developper)
VALUES
  ('Super Mario', 'super-mario', 'A platformer adventure', '2023-09-01', 'Nintendo', 'Nintendo'),
  ('Zelda Quest', 'zelda-quest', 'An epic action-adventure', '2024-02-15', 'Nintendo', 'Nintendo');

-- Genres
INSERT INTO genres (name)
VALUES
  ('Action'),
  ('Adventure'),
  ('Puzzle');

-- Platforms
INSERT INTO plateformes (name)
VALUES
  ('PC'),
  ('Switch'),
  ('Mobile');

-- Associations Jeux ↔ Genres
INSERT INTO game_genres (gameId, genreId)
VALUES
  (1, 1),
  (1, 2),
  (2, 2);

-- Associations Jeux ↔ Platforms
INSERT INTO game_platforms (gameId, plateformeId)
VALUES
  (1, 1),
  (1, 2),
  (2, 2),
  (2, 3);

-- challenges
INSERT INTO challenges (title, slug, description, rules, creation_date, userId, gameId)
VALUES
  ('Beat the castle', 'beat-the-castle', 'Terminer le château le plus vite possible', 'Temps <= 5min', '2025-06-10', 1, 1),
  ('Collect coins', 'collect-coins', 'Récupérer 100 pièces en une partie', 'Coins >= 100', '2025-06-10', 2, 2);

-- Participations
INSERT INTO participations (video_url, description, date_submit, userId, challengeId)
VALUES
  ('http://vid.io/1', 'Ma run rapide', '2025-06-11', 2, 1),
  ('http://vid.io/2', 'tout ramassé', '2025-06-11', 1, 2);

-- Votes Défis
INSERT INTO vote_challenges (userId, challengeId, date_vote)
VALUES
  (2, 1, '2025-06-11'),
  (1, 2, '2025-06-11');

-- Votes Participations
INSERT INTO vote_participations (userId, participationId, date_vote)
VALUES
  (1, 1, '2025-06-11'),
  (2, 2, '2025-06-11');


COMMIT;