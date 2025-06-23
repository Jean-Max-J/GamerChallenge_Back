import { Model, DataTypes } from 'sequelize';
import sequelize from '../configs/sequelize';
import { GroupMembersAttributes } from 'src/@types/groupAttributes';

class GroupMember extends Model<GroupMembersAttributes> implements GroupMembersAttributes {
  declare public user_id: number;
  declare public group_id: number;
  declare public role: string;

  declare public readonly createdAt: Date;
  declare public readonly updatedAt: Date;
}

GroupMember.init(
  {
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    group_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM('admin', 'member'),
      defaultValue: 'member',
    },
  },
  {
    sequelize,
    modelName: 'GroupMember',
    tableName: 'group_members',
  },
);

export default GroupMember;
