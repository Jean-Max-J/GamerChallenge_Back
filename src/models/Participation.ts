import { DataTypes, Model } from "sequelize";
import sequelize from "../configs/sequelize";
import { ParticipationAttributes } from "../@types/participationAttributes";

export class Participation
  extends Model<ParticipationAttributes>
  implements ParticipationAttributes
{

  declare public id: number;
  declare public video_url: string;
  declare public description: string;
  declare public dateSubmit: Date;
  declare public user_id: number;
  declare public challenge_id: number;

  declare public readonly createdAt: Date;
  declare public readonly updatedAt: Date;
}

Participation.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    video_url: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    dateSubmit: {
      type: DataTypes.DATE,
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
    },
  },
  {
    sequelize,
    tableName: 'participations',
    modelName: 'Participation',
    underscored: true, // pour created_at / updated_at
  }
);

export default Participation;
