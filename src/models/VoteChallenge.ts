import { DataTypes, Model} from "sequelize";
import sequelize from "../configs/sequelize";

// les attributs
import { VoteChallengeAttributes } from "@/@types/voteChallengeAttributes";

// Tous les champs sont obligatoires


// classe du model
export class VoteChallenge
extends Model<VoteChallengeAttributes>
// implements = la classe liste toutes les propriétes.
implements VoteChallengeAttributes {
    public id : number = 0;
    public userId: number = 0;
    public challenge_id: number = 0;
    public date_Vote: Date = new Date;

  // je précise les types pour chaque champ
 
}
// Je défini les colonnes & options du model
VoteChallenge.init (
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
        date_Vote: {
            type: DataTypes.DATE,
            allowNull: false,
        },
    },

    {sequelize,
        tableName: 'Vote_challenges',
        modelName: 'VoteChallenge',
    }
);

export default VoteChallenge; 