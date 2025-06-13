import { DataTypes, Model } from "sequelize";
import sequelize from "../configs/sequelize";
import { ParticipationAttributes } from "@/@types/participationAttributes";

export class Participation
  extends Model<ParticipationAttributes>
  implements ParticipationAttributes
{

  public id!: number;
  public video_url!: string;
  public description!: string;
  public dateSubmit!: Date;
  public user_id!: number;
  public challenge_id!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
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
