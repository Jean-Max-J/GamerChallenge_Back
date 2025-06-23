import Challenge from '../models/Challenge';
import Game from '../models/Game';
import Genre from '../models/Genre';
import Participation from '../models/Participation';
import Platform from './Platform';
import User from '../models/User';
import VoteChallenge from './VoteChallenge';
import VoteParticipation from '../models/VoteParticipation';
import Comment from './Comment';
import Follow from './Follow';
import { Notification } from './Notification';
import Group from './Group';
import GroupMember from './GroupMember';
import { GroupMessage } from './GroupMessage';

// === Relation 1-N : Un utilisateur propose plusieurs défis ===
User.hasMany(Challenge, { foreignKey: 'user_id' });
Challenge.belongsTo(User, { foreignKey: 'user_id' });

// === Relation 1-N : Un défi reçoit plusieurs participations ===
Challenge.hasMany(Participation, { foreignKey: 'challenge_id' });
Participation.belongsTo(Challenge, { foreignKey: 'challenge_id' });

// === Relation 1-N : Un utilisateur soumet plusieurs participations ===
User.hasMany(Participation, { foreignKey: 'user_id' });
Participation.belongsTo(User, { foreignKey: 'user_id' });

// === Relation 1-N : Un utilisateur soumet plusieurs commentiares ===
User.hasMany(Comment, { foreignKey: 'user_id' });
Comment.belongsTo(User, { foreignKey: 'user_id' });

// === Relation 1-N : Un défi reçoit plusieurs commentaires ===
Challenge.hasMany(Comment, { foreignKey: 'challenge_id' });
Comment.belongsTo(Challenge, { foreignKey: 'challenge_id' });

// === Relation 1-N : Un utilisateur vote pour plusieurs défis ===
User.hasMany(VoteChallenge, { foreignKey: 'user_id' });
VoteChallenge.belongsTo(User, { foreignKey: 'user_id' });

// === Relation 1-N : Un défi reçoit plusieurs votes ===
Challenge.hasMany(VoteChallenge, { foreignKey: 'challenge_id' });
VoteChallenge.belongsTo(Challenge, { foreignKey: 'challenge_id' });

// === Relation 1-N : Un utilisateur vote pour plusieurs participations ===
User.hasMany(VoteParticipation, { foreignKey: 'user_id' });
VoteParticipation.belongsTo(User, { foreignKey: 'user_id' });

// === Relation 1-N : Une participation reçoit plusieurs votes ===
Participation.hasMany(VoteParticipation, { foreignKey: 'participation_id' });
VoteParticipation.belongsTo(Participation, { foreignKey: 'participation_id' });

// === Relation 1-N : Un jeu a plusieurs défis ===
Game.hasMany(Challenge, { foreignKey: 'game_id' });
Challenge.belongsTo(Game, { foreignKey: 'game_id' });

// === Relation N-N : Jeu <-> Genre via game_genres ===
Game.belongsToMany(Genre, {
  through: 'game_genres',
  foreignKey: 'game_id',
  otherKey: 'genre_id',
});
Genre.belongsToMany(Game, {
  through: 'game_genres',
  foreignKey: 'genre_id',
  otherKey: 'game_id',
});
// ==========================================================================

// === Relation N-N : Jeu <-> Plateforme via game_platforms ===
Game.belongsToMany(Platform, {
  through: 'game_platforms',
  foreignKey: 'game_id',
  otherKey: 'platform_id',
});
Platform.belongsToMany(Game, {
  through: 'game_platforms',
  foreignKey: 'platform_id',
  otherKey: 'game_id',
});
// ==========================================================================

// === Relation N-N : User qui follow <-> User qui est follow via Follow ===
User.belongsToMany(User, {
  through: Follow,
  as: 'followings',
  foreignKey: 'follower_id',
  otherKey: 'following_id',
});

User.belongsToMany(User, {
  through: Follow,
  as: 'follower',
  foreignKey: 'follower_id',
  otherKey: 'following_id',
});
// ==========================================================================

// === Relation N-N : User qui reçoit des notifications <-> User qui envoie des notifications ===

//Celui qui reçois
User.hasMany(Notification, { foreignKey: 'follower_id', as: 'notifications' });
Notification.belongsTo(User, { foreignKey: 'follower_id', as: 'follower' });

// Celui qui envoi
User.hasMany(Notification, { foreignKey: 'followed_id', as: 'generatedNotifications' });
Notification.belongsTo(User, { foreignKey: 'followed_id', as: 'followed' });

// ==========================================================================

// === Relation N-N : User qui reçoit des notifications <-> User qui envoie des notifications ===

User.belongsToMany(Group, {
  through: GroupMember,
  foreignKey: 'user_id',
  otherKey: 'group_id',
  as: 'groups',
});

Group.belongsToMany(User, {
  through: GroupMember,
  foreignKey: 'group_id',
  otherKey: 'user_id',
  as: 'members',
});
// ==========================================================================

// === Group <-> GroupMessage ===

Group.hasMany(GroupMessage, { foreignKey: 'group_id', as: 'Messages' });
GroupMessage.belongsTo(Group, { foreignKey: 'group_id' });

User.hasMany(GroupMessage, { foreignKey: 'user_id', as: 'SentMessages' });
GroupMessage.belongsTo(User, { foreignKey: 'user_id', as: 'sender' });

// ==========================================================================

export {
  Challenge,
  Game,
  Genre,
  Participation,
  Platform,
  User,
  VoteChallenge,
  VoteParticipation,
  Comment,
  Notification,
  Group,
  GroupMember,
  GroupMessage,
};
