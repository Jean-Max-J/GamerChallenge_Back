import { DataTypes, Model } from "sequelize";
import sequelize from "../configs/sequelize";
import { VoteChallengeAttributes } from "@/@types/voteChallengeAttributes";

export class VoteChallenge
  extends Model<VoteChallengeAttributes>
  implements VoteChallengeAttributes
{
  public id!: number;
  public user_id!: number;
  public challenge_id!: number;
  public dateVote!: Date;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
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
      references: { model: "users", key: "id" },
    },
    challenge_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "challenges", key: "id" },
      field: "challenge_id", // correspondance avec la BDD
    },
    dateVote: {
      type: DataTypes.DATE,
      allowNull: false,
      field: "date_vote",
    },
  },
  {
    sequelize,
    tableName: "challenge_votes", // correspond à ta seed
    modelName: "VoteChallenge",
    underscored: true,
  }
);

export default VoteChallenge;
