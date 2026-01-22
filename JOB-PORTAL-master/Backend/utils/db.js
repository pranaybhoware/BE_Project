import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

// Initialize Sequelize for MySQL
export const sequelize = new Sequelize(
  process.env.MYSQL_DB,
  process.env.MYSQL_USER,
  process.env.MYSQL_PASSWORD,
  {
    host: process.env.MYSQL_HOST || "localhost",
    port: process.env.MYSQL_PORT ? Number(process.env.MYSQL_PORT) : 3306,
    dialect: "mysql",
    logging: false,
  }
);

// Connect and sync models
const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("MySQL connection has been established successfully.");

    // Import models so associations are registered before sync
    await import("../models/user.model.js");
    await import("../models/company.model.js");
    await import("../models/job.model.js");
    await import("../models/application.model.js");

    await sequelize.sync();
    console.log("Database synced successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
    process.exit(1);
  }
};

export default connectDB;
