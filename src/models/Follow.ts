import { DataTypes, Model } from 'sequelize';
import sequelize from '../configs/sequelize';
import { followAttributes } from 'src/@types/followAttributes';

export class Follow extends Model<followAttributes> implements followAttributes {
  //declare pour indiqué a typescript que les proprieté existent déjà
  declare public follower_id: number;
  declare public following_id: number;

  // si tu utilises timestamps
  declare public readonly createdAt: Date;
  declare public readonly updatedAt: Date;
}

Follow.init(
  {
    follower_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
    },
    following_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
    },
  },
  {
    sequelize,
    modelName: 'Follow',
    tableName: 'follows',
  },
);

export default Follow;
