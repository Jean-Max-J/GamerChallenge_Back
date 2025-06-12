import { DataTypes, Model} from "sequelize";
import sequelize from "../configs/sequelize";

// les attributs
export type ChallengeAttributes = {
    id: number;
    title:string;
    slug: string;
    description: string;
    rules: string;
    creationDate: Date;
    userId: number; // Foreign key vers la table User
    gameId: number // Foreign key vers la table Game
};

// Tous les champs sont obligatoires
export type ChallengeCreation = ChallengeAttributes;

// classe du model
export class Challenge
extends Model<ChallengeAttributes, ChallengeCreation>
// implements = la classe liste toutes les propriétes.
implements ChallengeAttributes {
    public id : number = 0;
    public title: string = '';
    public slug: string = '';
    public description: string = '';
    public rules: string = '';
    public creationDate: Date = new Date;
    public userId: number = 0;
    public gameId: number = 0;
}
// Je défini les colonnes & options du model
Challenge.init (
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },
        title: {
            type: DataTypes.STRING,
            unique: true,
            allowNull: false,
        },
        slug: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        description: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        rules: {
            type:DataTypes.STRING,
            allowNull: false,
        },
        creationDate: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: 'users', key: 'id' },
        },
        gameId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: 'games', key: 'id' },
        },
    },

    {sequelize,
        tableName: 'challenges',
        modelName: 'Challenge',
    }
);

export default Challenge; 