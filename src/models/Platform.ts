import { DataTypes, Model} from "sequelize";
import sequelize from "../configs/sequelize";

// les attributs
export type PlatformAttributes = {
    id: number;
    name:string;
};

// Tous les champs sont obligatoires
export type PlatformCreation = PlatformAttributes;

// classe du model
export class Platform
extends Model<PlatformAttributes, PlatformCreation>
// implements = la classe liste toutes les propriétes.
implements PlatformAttributes {
    public id : number = 0;
    public name: string = '';

}
// Je défini les colonnes & options du model
Platform.init (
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
    },

    {sequelize,
        tableName: 'plateformes',
        modelName: 'Platform',
    }
);

export default Platform; 