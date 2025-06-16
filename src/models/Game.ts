import { DataTypes, Model } from "sequelize";
import sequelize from "../configs/sequelize";
import { GameAttributes } from "../@types/gameAttributes";

export class Game
  extends Model<GameAttributes>
  implements GameAttributes
{

  declare public id: number;
  declare public name: string;
  declare public slug: string;
  declare public synopsis: string;
  declare public release_date: Date;
  declare public editor: string;
  declare public developper: string;
  declare public game_cover: string;
  
  declare public readonly createdAt: Date;
  declare  public readonly updatedAt: Date;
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
    game_cover: {
      type: DataTypes.STRING,
      allowNull: true,
    }
  },
  {
    sequelize,
    tableName: 'games',
    modelName: 'Game',
    underscored: true
  }
);

export default Game;
