import { DataTypes, Model} from "sequelize";
import sequelize from "../configs/sequelize";

// les attributs
import { GenreAttributes } from "@/@types/genreAttributes";

// Tous les champs sont obligatoires
;

// classe du model
export class Genre
extends Model<GenreAttributes>
// implements = la classe liste toutes les propriétes.
implements GenreAttributes {
    public id : number = 0;
    public name: string = '';

}
// Je défini les colonnes & options du model
Genre.init (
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
        tableName: 'genres',
        modelName: 'Genre',
    }
);

export default Genre; 