import { DataTypes, Model} from "sequelize";
import sequelize from "../configs/sequelize";

// les attributs
export type GameAttributes = {
    id: number;
    name:string;
    slug: string;
    synopsis: string;
    releaseDate: Date;
    editor: string;
    developper: string;
};

// Tous les champs sont obligatoires
export type GameCreation = GameAttributes;

// classe du model
export class Game
extends Model<GameAttributes, GameCreation>
// implements = la classe liste toutes les propriétes.
implements GameAttributes {
    public id : number = 0;
    public name: string = '';
    public slug: string = '';
    public synopsis: string ='' ;
    public releaseDate: Date = new Date;
    public editor: string = '';
    public developper: string = '';

  // je précise les types pour chaque champ
 
}
// Je défini les colonnes & options du model
Game.init (
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },
        name: {
            type: DataTypes.STRING,
            unique: true,
            allowNull: false,
        },
        slug: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        synopsis: {
            type: DataTypes.STRING,
            allowNull: true
        },
        releaseDate: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        editor: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        developper: {
            type: DataTypes.STRING,
            allowNull: true,
        },
    },

    {sequelize,
        tableName: 'games',
        modelName: 'Game',
    }
);

export default Game; 