import { DataTypes, Model} from "sequelize";
import sequelize from "../configs/sequelize";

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

export type UserCreation = UserAttributes;

export class User 
extends Model<UserAttributes, UserCreation>

implements UserAttributes {
    public id: number = 0;
    public pseudo: string = '';
    public firtsname: string = '';
    public lastname: string = '';
    public email: string = '';
    public isVerified: boolean = false;
    public password: string = '';
    public registration: Date = new Date; 
}
User.init (
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },
        pseudo: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        firtsname: {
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
        isVerified: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false
        },
        registration: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW, // date d'aujourd'hui par défaut
            allowNull: false,
        },
    },

    {sequelize,
        tableName: 'users',
        modelName: 'User',
    }
);

export default User; 