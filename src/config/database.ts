// import { Sequelize } from "sequelize";

// export const sequelize = new Sequelize(
//     "meeting_db", "meeting_user", "password",
//     {
//         host: "localhost",
//         dialect: "postgres",
//         port: 5432,
//         logging: false
//     }
// );
// await sequelize.authenticate();
// console.log("DB Connected");

import { Sequelize } from "sequelize";

export const sequelize = new Sequelize(
    "postgres://meeting_user:12345678@127.0.0.1:5432/meeting_db",
    {
        dialect: "postgres",
        logging: false,
    }
);
