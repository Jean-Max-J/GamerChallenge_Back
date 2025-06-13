

import Challenge from "../models/Challenge";
import Game from "../models/Game";
import Genre from "../models/Genre";
import Participation from "../models/Participation";
import Platform from "./Platform";
import User from "../models/User";
import VoteChallenge from "./VoteChallenge";
import VoteParticipation from "../models/VoteParticipation";


// === Relation 1-N : Un utilisateur propose plusieurs défis ===
// User (1) ← Challenge (N) via la clé étrangère 'userId'
User.hasMany(Challenge, { foreignKey: 'userId', as: 'challenges' });
Challenge.belongsTo(User, { foreignKey: 'userId', as: 'creator' });

// === Relation 1-N : Un défi reçoit plusieurs participations ===
// Challenge (1) ← Participation (N) via 'challengeId'
Challenge.hasMany(Participation, { foreignKey: 'challengeId', as: 'participations' });
Participation.belongsTo(Challenge, { foreignKey: 'challengeId', as: 'challenge' });

// === Relation 1-N : Un utilisateur soumet plusieurs participations ===
// User (1) ← Participation (N) via 'userId'
User.hasMany(Participation, { foreignKey: 'userId', as: 'submissions' });
Participation.belongsTo(User, { foreignKey: 'userId', as: 'submitter' });

// === Relation 1-N : Un utilisateur vote pour plusieurs défis ===
// User (1) ← VoteChallenge (N) via 'userId'
User.hasMany(VoteChallenge, { foreignKey: 'userId', as: 'challengeVotes' });
VoteChallenge.belongsTo(User, { foreignKey: 'userId', as: 'voter' });

// === Relation 1-N : Un défi reçoit plusieurs votes ===
// Challenge (1) ← VoteChallenge (N) via 'challengeId'
Challenge.hasMany(VoteChallenge, { foreignKey: 'challengeId', as: 'votes' });
VoteChallenge.belongsTo(Challenge, { foreignKey: 'challengeId', as: 'challengeVote' });

// === Relation 1-N : Un utilisateur vote pour plusieurs participations ===
// User (1) ← VoteParticipation (N) via 'userId'
User.hasMany(VoteParticipation, { foreignKey: 'userId', as: 'participationVotes' });
VoteParticipation.belongsTo(User, { foreignKey: 'userId', as: 'voterParticipation' });

// === Relation 1-N : Une participation reçoit plusieurs votes ===
// Participation (1) ← VoteParticipation (N) via 'participationId'
Participation.hasMany(VoteParticipation, { foreignKey: 'participationId', as: 'votes' });
VoteParticipation.belongsTo(Participation, { foreignKey: 'participationId', as: 'participationVote' });

// === Relation 1-N : Un jeu a plusieurs défis ===
// Game (1) ← Challenge (N) via 'gameId'
Game.hasMany(Challenge, { foreignKey: 'gameId', as: 'challenges' });
Challenge.belongsTo(Game, { foreignKey: 'gameId', as: 'game' });

// === Relation N-N : Jeu <-> Genre via GameGenre ===
// Un jeu peut avoir plusieurs genres et un genre plusieurs jeux
Game.belongsToMany(Genre, {
  through: "game_genres",
  foreignKey: 'gameId',    // clé du jeu dans la table pivot
  otherKey: 'genreId',     // clé du genre dans la table pivot
  as: 'genres',
});
Genre.belongsToMany(Game, {
  through: "game_genres",
  foreignKey: 'genreId',
  otherKey: 'gameId',
  as: 'games',
});

// === Relation N-N : Jeu <-> Plateforme via GamePlatform ===
// Un jeu peut être sur plusieurs plateformes et une plateforme plusieurs jeux
Game.belongsToMany(Platform, {
  through: "game_platform",
  foreignKey: 'gameId',         // clé du jeu dans la table pivot
  otherKey: 'platformId',      // clé de la plateforme dans la table pivot
  as: 'platforms',
});
Platform.belongsToMany(Game, {
  through: "game_platform",
  foreignKey: 'platformId',   
  otherKey: 'gameId',
  as: 'games',
});

export {Challenge, Game, Genre, Participation, Platform, User, VoteChallenge, VoteParticipation};
