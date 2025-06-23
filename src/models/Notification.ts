import { DataTypes, Model } from 'sequelize';
import sequelize from '../configs/sequelize';
import { NotificationAttributes } from '../@types/notification.Attributes';

export class Notification extends Model<NotificationAttributes> implements NotificationAttributes {
  declare public follower_id: number;
  declare public followed_id: number;
  declare public id: number;
  declare public content: string;
  declare public is_read: boolean;
  declare public readonly createdAt: Date;
  declare public readonly updatedAt: Date;
}

Notification.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    follower_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    followed_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    content: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    is_read: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'Notification',
    tableName: 'notifications',
  },
);
