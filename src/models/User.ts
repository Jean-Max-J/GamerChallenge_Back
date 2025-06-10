import { DataTypes, Model} from "sequelize";
import sequelize from "../configs/sequelize";

// les attributs du USER
export type UserAttributes = {
    id: number;
    pseudo:string;
    firtsname: string;
    lastname: string;
    email: string;
    isVerified: boolean;
    password: string;
    registration: Date;
};

// Tous les champs sont obligatoires
export type UserCreation = UserAttributes;

// classe du model
export class User 
extends Model<UserAttributes, UserCreation>
// implements = la classe liste toutes les propriétes.
implements UserAttributes {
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
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        pseudo: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        firtsname: {
            type: DataTypes.STRING,
        },
        lastname: {
            type: DataTypes.STRING
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true,
            },
        },
        isVerified: {
            type: DataTypes.BOOLEAN,
        },
        password: {
            type: DataTypes.STRING,
        },
        registration: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW, // date d'aujourd'hui par défaut
        },
    },

    {sequelize,
        tableName: 'utilisateurs',
        modelName: 'User',
    }
);

export default User; 