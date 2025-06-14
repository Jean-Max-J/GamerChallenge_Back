import { DataTypes, Model } from "sequelize";
import sequelize from "../configs/sequelize";
import { GenreAttributes } from "../@types/genreAttributes";

export class Genre
  extends Model<GenreAttributes>
  implements GenreAttributes
{
  declare public id: number;
  declare public name: string;

  declare public readonly createdAt: Date;
  declare public readonly updatedAt: Date;
}

Genre.init(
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
  },
  {
    sequelize,
    tableName: 'genres',
    modelName: 'Genre',
    underscored: true, // gère created_at / updated_at automatiquement
  }
);

export default Genre;
