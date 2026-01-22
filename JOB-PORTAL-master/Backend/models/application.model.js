import { DataTypes, Model } from "sequelize";
import { sequelize } from "../utils/db.js";
import { Job } from "./job.model.js";
import { User } from "./user.model.js";

export class Application extends Model {}

Application.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    jobId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: {
        model: Job,
        key: "id",
      },
    },
    applicantId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: {
        model: User,
        key: "id",
      },
    },
    status: {
      type: DataTypes.ENUM("pending", "accepted", "rejected"),
      allowNull: false,
      defaultValue: "pending",
    },
  },
  {
    sequelize,
    modelName: "Application",
    tableName: "applications",
    timestamps: true,
  }
);

// Associations
Job.hasMany(Application, { foreignKey: "jobId", as: "applications" });
Application.belongsTo(Job, { foreignKey: "jobId", as: "job" });

User.hasMany(Application, { foreignKey: "applicantId", as: "applications" });
Application.belongsTo(User, {
  foreignKey: "applicantId",
  as: "applicant",
});
