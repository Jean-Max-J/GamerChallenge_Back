// src/models/GroupMessage.ts
import { Model, DataTypes } from 'sequelize';
import sequelize from '../configs/sequelize';

export class GroupMessage extends Model {
  declare id: number;
  declare group_id: number;
  declare user_id: number;
  declare content: string;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

GroupMessage.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    group_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'group_messages',
    modelName: 'GroupMessage',
  },
);
