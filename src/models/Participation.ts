import { DataTypes, Model} from "sequelize";
import sequelize from "../configs/sequelize";

// les attributs
export type ParticipationAttributes = {
    id: number;
    videoUrl:string;
    description: string;
    dateSubmit: Date;
    userId: number;
    challengeId: number;
};

// Tous les champs sont obligatoires
export type ParticipationCreation = ParticipationAttributes;

// classe du model
export class Participation
extends Model<ParticipationAttributes, ParticipationCreation>
// implements = la classe liste toutes les propriétes.
implements ParticipationAttributes {

    public id : number = 0;
    public videoUrl: string = '';
    public description: string ='';
    public dateSubmit: Date = new Date;
    public userId: number = 0;
    public challengeId: number = 0;


  // je précise les types pour chaque champ
 
}
// Je défini les colonnes & options du model
Participation.init (
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },

        videoUrl: {
            type: DataTypes.STRING,
            allowNull: false,
        },

        description: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        dateSubmit: {
            type: DataTypes.DATE,
            allowNull: false
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: 'users', key: 'id' },
        },

        challengeId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: 'challenges', key: 'id' },
        },
    },

    {sequelize,
        tableName: 'participations',
        modelName: 'Participation',
    }
);

export default Participation; 