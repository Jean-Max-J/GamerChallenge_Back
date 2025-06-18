import { DataTypes, Model } from 'sequelize';
import sequelize from '../configs/sequelize';
import { VoteChallengeAttributes } from '../@types/voteChallengeAttributes';

export class VoteChallenge
  extends Model<VoteChallengeAttributes>
  implements VoteChallengeAttributes
{
  declare public id: number;
  declare public user_id: number;
  declare public challenge_id: number;
  declare public dateVote: Date;

  declare public readonly createdAt: Date;
  declare public readonly updatedAt: Date;
}

VoteChallenge.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'users', key: 'id' },
    },
    challenge_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'challenges', key: 'id' },
      field: 'challenge_id', // correspondance avec la BDD
    },
    dateVote: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'date_vote',
    },
  },
  {
    sequelize,
    tableName: 'challenge_votes', // correspond à ta seed
    modelName: 'VoteChallenge',
    underscored: true,
  },
);

export default VoteChallenge;
