import { DataTypes, Model } from "sequelize";
import sequelize from "../configs/sequelize";

// Attributs TypeScript du modèle
import { ChallengeAttributes } from "../@types/challengeAttributes";

export class Challenge
  extends Model<ChallengeAttributes>
  implements ChallengeAttributes
{

  //declare pour indiqué a typescript que les proprieté existent déjà
  declare public id: number;
  declare public title: string;
  declare public slug: string;
  declare public description: string;
  declare public rules: string;
  declare public creationDate: Date;
  declare public user_id: number;
  declare public game_id: number;

  // si tu utilises timestamps
  declare public readonly createdAt: Date;
  declare public readonly updatedAt: Date;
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
