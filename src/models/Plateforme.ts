import { DataTypes, Model} from "sequelize";
import sequelize from "../configs/sequelize";

// les attributs
export type PlateformeAttributes = {
    id: number;
    name:string;
};

// Tous les champs sont obligatoires
export type PlateformeCreation = PlateformeAttributes;

// classe du model
export class Plateforme
extends Model<PlateformeAttributes, PlateformeCreation>
// implements = la classe liste toutes les propriétes.
implements PlateformeAttributes {
    public id : number = 0;
    public name: string = '';

}
// Je défini les colonnes & options du model
Plateforme.init (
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
        modelName: 'Plateforme',
    }
);

export default Plateforme; 