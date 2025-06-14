import { DataTypes, Model } from "sequelize";
import sequelize from "../configs/sequelize";
import { PlatformAttributes } from "../@types/platformAttributes";

export class Platform
  extends Model<PlatformAttributes>
  implements PlatformAttributes
{
  declare public id: number;
  declare public name: string;

  declare public readonly createdAt: Date;
  declare public readonly updatedAt: Date;
}

Platform.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
  },
  {
    sequelize,
    tableName: 'platforms',
    modelName: 'Platform',
    underscored: true, // gère created_at et updated_at automatiquement
  }
);

export default Platform;
