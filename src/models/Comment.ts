import { DataTypes, Model } from 'sequelize';
import sequelize from '../configs/sequelize';

import type { CommentAttributes } from '../@types/commentAttributes';

export class Comment extends Model<CommentAttributes> implements CommentAttributes {
  // Déclaration des propriétés du modèle
  declare public id: number;
  declare public user_id: number;
  declare public challenge_id: number;
  declare public content: string;

  // Propriétés de timestamps
  declare public readonly created_at: Date;
  declare public readonly updated_at: Date;
}

Comment.init(
  {
<<<<<<< doc-swagger
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    challenge_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    content: {
      type: DataTypes.STRING,
      allowNull: false,
    },
=======
      id: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
      },
      user_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
      },
      challenge_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
      },
      content: {
          type: DataTypes.STRING,
          allowNull: false,
      },
>>>>>>> main
  },
  {
    sequelize,
    tableName: 'comments',
    modelName: 'Comment',
    underscored: true,
  },
);

export default Comment;
