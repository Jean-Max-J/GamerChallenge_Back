import { DataTypes, Model } from "sequelize";
import sequelize from "../configs/sequelize";
import { GameAttributes } from "@/@types/gameAttributes";

export class Game
  extends Model<GameAttributes>
  implements GameAttributes
{
  public id!: number;
  public name!: string;
  public slug!: string;
  public synopsis!: string;
  public release_date!: Date;
  public editor!: string;
  public developper!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Game.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    slug: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    synopsis: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    release_date: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'release_date',
    },
    editor: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    developper: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'games',
    modelName: 'Game',
    underscored: true
  }
);

export default Game;
