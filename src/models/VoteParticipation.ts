import { DataTypes, Model } from "sequelize";
import sequelize from "../configs/sequelize";
import { VoteParticipationAttributes } from "../@types/voteParticipationAttributes";

export class VoteParticipation
  extends Model<VoteParticipationAttributes>
  implements VoteParticipationAttributes
{
  declare public id: number;
  declare public user_id: number;
  declare public participation_id: number;
  declare public date_vote: Date;
}

VoteParticipation.init(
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
      field: "user_id",  // ou 'user_id' si tu veux snake_case côté DB (à adapter)
    },
    participation_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "participations", key: "id" },
      field: "participation_id",
    },
    date_vote: {
      type: DataTypes.DATE,
      allowNull: false,
      field: "date_vote",
    },
  },
  {
    sequelize,
    tableName: "participation_votes",
    modelName: "VoteParticipation",
    underscored: true, // active la conversion camelCase <-> snake_case automatique
  }
);

export default VoteParticipation;
