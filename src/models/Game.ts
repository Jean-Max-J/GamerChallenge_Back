import { DataTypes, Model} from "sequelize";
import sequelize from "../configs/sequelize";

// les attributs du USER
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
    name: string;
    slug: string;
    synopsis: string;
    releaseDate: Date;
    editor: string;
    developper: string;
    public id: number = 0;
    public pseudo: string = '';
    public firtsname: string = '';
    public lastname: string = '';
    public email: string = '';
    public isVerified: boolean = false;
    public password: string = '';
    public registration: Date = new Date; 
  // je précise les types pour chaque champ
 
}
// Je défini les colonnes & options du model
User.init (
    {
       
    },

    {sequelize,
        tableName: 'utilisateurs',
        modelName: 'User',
    }
);

export default User; 