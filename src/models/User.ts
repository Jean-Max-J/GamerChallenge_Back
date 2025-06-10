import { DataTypes, Model} from "sequelize";
import sequelize from "../configs/sequelize";

// les attributs du USER
export type UserAttributes = {
    id: number;
    pseudo:string;
    prenom: string;
    nom: string;
    email: string;
    verifier: boolean;
    mot_de_passe: string;
    date_inscription: Date;
};

// Tous les champs sont obligatoires
export type UserCreation = UserAttributes;

// classe du model
export class User 
extends Model<UserAttributes, UserCreation>
// implements = la classe liste toutes les propriétes.
implements UserAttributes {
  // je précise les types pour chaque champ
   public id: number = 0;
   public pseudo: string = '';
   public prenom: string = '';
   public nom: string = '';
   public email: string = '';
   public verifier: boolean = false;
   public mot_de_passe: string = '';
   public date_inscription: Date = new Date; 
}
// Je défini les colonnes & options du model
User.init (
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        pseudo: {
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
        mot_de_passe: {
            type: DataTypes.BOOLEAN,
        },
        date_inscription: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW, // date d'aujourd'hui par défaut
        },
        verifier: "",
        prenom: "",
        nom: ""
    },

    {sequelize,
        tableName: 'utilisateurs',
        modelName: 'User',
    }
);

export default User; 