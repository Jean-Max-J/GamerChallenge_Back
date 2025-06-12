import { DataTypes, Model} from "sequelize";
import sequelize from "../configs/sequelize";

// les attributs
export type VoteParticipationAttributes = {
    id: number;
    userId: number;
    participation_id: number;
    date_Vote: Date;

};

// Tous les champs sont obligatoires
export type VoteParticipationCreation = VoteParticipationAttributes;

// classe du model
export class VoteParticipation
extends Model<VoteParticipationAttributes, VoteParticipationCreation>
// implements = la classe liste toutes les propriétes.
implements VoteParticipationAttributes {
    public id : number = 0;
    public userId: number = 0;
    public participation_id: number = 0;
    public date_Vote: Date = new Date;

  // je précise les types pour chaque champ
 
}
// Je défini les colonnes & options du model
VoteParticipation.init (
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },

        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: 'users', key: 'id' },
        },

        participation_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: 'participations', key: 'id' },
        },

        date_Vote: {
            type: DataTypes.DATE,
            allowNull: false,
        }
        ,
    },

    {sequelize,
        tableName: 'Vote_participations',
        modelName: 'Vote_Participation',
    }
);

export default VoteParticipation; 