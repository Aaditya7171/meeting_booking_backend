import { DataTypes, Model } from "sequelize";
import { sequelize } from "../../../config/database.js";
import { User } from "./user.model.js";

export class Meeting extends Model {
    public id!: number;
    public userId!: number;
    public startTime!: Date;
    public endTime!: Date;
}

Meeting.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: "user_id"
        },
        startTime: {
            type: DataTypes.DATE,
            allowNull: false,
            field: "start_time"
        },
        endTime: {
            type: DataTypes.DATE,
            allowNull: false,
            field: "end_time"
        }
    },
    {
        sequelize,
        tableName: "meetings",
        underscored: true,
        timestamps: true,
        indexes: [
            { fields: ["userId", "startTime", "endTime"] }
        ]
    }
);

Meeting.belongsTo(User, { foreignKey: "userId" });
User.hasMany(Meeting, { foreignKey: "userId" });
