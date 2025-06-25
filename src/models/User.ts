import { DataTypes, Model } from 'sequelize';
import sequelize from '../configs/sequelize';
import { UserAttributes } from '../@types/userAttributes';
import Group from './Group';

export class User extends Model<UserAttributes> implements UserAttributes {
  declare public id: number;
  declare public username: string;
  declare public firstname: string;
  declare public lastname: string;
  declare public email: string;
  declare public avatar: string;
  declare public stream: string;
  declare public is_verified: boolean;
  declare public verificationToken: string;
  declare public resetToken?: string;
  declare public resetTokenExpiry?: Date;
  declare public password: string;
  declare public registration: Date;
  declare groups?: Group[];
  declare public readonly createdAt: Date;
  declare public readonly updatedAt: Date;
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    firstname: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    lastname: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    avatar: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    stream:{
      type: DataTypes.STRING,
      allowNull:true,
    },
    is_verified: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    verificationToken: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    resetToken: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    resetTokenExpiry: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'users',
    modelName: 'User',
    underscored: true, // gère created_at, updated_at, cohérent avec tes seeds
  },
);

export default User;
