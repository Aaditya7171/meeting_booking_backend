import dotenv from "dotenv";
dotenv.config();

import express from "express";
import { Sequelize } from "sequelize";
import meetingRoutes from "./modules/meeting/routes/index.js";

const app = express();
app.use(express.json());
app.use(meetingRoutes);

export const sequelize = new Sequelize(
    process.env.DB_NAME as string,
    process.env.DB_USER as string,
    process.env.DB_PASSWORD as string,
    {
        host: process.env.DB_HOST!,
        port: Number(process.env.DB_PORT),
        dialect: "postgres",
        logging: false
    }
);

(async () => {
    await sequelize.authenticate();
    console.log("DB connected");

    await sequelize.sync({ alter: true });
    app.listen(3000, () => console.log("Server running"));
})();
