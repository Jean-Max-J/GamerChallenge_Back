import { DataTypes, Model } from "sequelize";
import sequelize from "../configs/sequelize";
import { GenreAttributes } from "@/@types/genreAttributes";

export class Genre
  extends Model<GenreAttributes>
  implements GenreAttributes
{
  public id!: number;
  public name!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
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
