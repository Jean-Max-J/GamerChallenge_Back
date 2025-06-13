import { DataTypes, Model } from "sequelize";
import sequelize from "../configs/sequelize";

// Attributs TypeScript du modèle
import { ChallengeAttributes } from "@/@types/challengeAttributes";

export class Challenge
  extends Model<ChallengeAttributes>
  implements ChallengeAttributes
{
  public id!: number;
  public title!: string;
  public slug!: string;
  public description!: string;
  public rules!: string;
  public creationDate!: Date;
  public user_id!: number;
  public game_id!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

// Définition du modèle Sequelize
Challenge.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    slug: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    rules: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    creationDate: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'creation_date',
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'user_id',
      references: {
        model: 'users',
        key: 'id',
      },
    },
    game_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'game_id',
      references: {
        model: 'games',
        key: 'id',
      },
    },
  },
  {
    sequelize,
    tableName: 'challenges',
    modelName: 'Challenge',
    underscored: true,
  }
);

export default Challenge;
