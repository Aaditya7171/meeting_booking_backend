import { DataTypes, Model } from "sequelize";
import { sequelize } from "../../../config/database.js";

export class User extends Model {
    public id!: number;
    public name!: string;
    public email!: string;
}

User.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        name: DataTypes.STRING,
        email: {
            type: DataTypes.STRING,
            unique: true
        }
    },
    { sequelize, tableName: "users", timestamps: true, underscored: true }
);
