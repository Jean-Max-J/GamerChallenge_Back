import { Model, DataTypes } from 'sequelize';
import sequelize from '../configs/sequelize';
import { GroupAttributes } from 'src/@types/groupAttributes';
import { User } from './Associations';

class Group extends Model<GroupAttributes> implements GroupAttributes {
  declare public id: number;
  declare public name: string;
  declare public description: string;
  declare members?: User[];

  declare public readonly createdAt: Date;
  declare public readonly updatedAt: Date;
}

Group.init(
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
    description: DataTypes.TEXT,
  },
  {
    sequelize,
    modelName: 'Group',
    tableName: 'groups',
  },
);

export default Group;
