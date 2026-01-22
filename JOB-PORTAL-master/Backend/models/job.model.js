import { DataTypes, Model } from "sequelize";
import { sequelize } from "../utils/db.js";
import { Company } from "./company.model.js";
import { User } from "./user.model.js";

export class Job extends Model {}

Job.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    requirements: {
      type: DataTypes.TEXT,
      allowNull: true,
      get() {
        const raw = this.getDataValue("requirements");
        if (!raw) return [];
        return raw.split(",").map((s) => s.trim()).filter(Boolean);
      },
      set(val) {
        if (Array.isArray(val)) {
          this.setDataValue("requirements", val.join(","));
        } else {
          this.setDataValue("requirements", val || "");
        }
      },
    },
    salary: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    experienceLevel: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
    },
    location: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    jobType: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    position: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
    },
    companyId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: {
        model: Company,
        key: "id",
      },
    },
    createdBy: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: {
        model: User,
        key: "id",
      },
    },
  },
  {
    sequelize,
    modelName: "Job",
    tableName: "jobs",
    timestamps: true,
  }
);

// Associations
Company.hasMany(Job, { foreignKey: "companyId", as: "jobs" });
Job.belongsTo(Company, { foreignKey: "companyId", as: "company" });

User.hasMany(Job, { foreignKey: "createdBy", as: "createdJobs" });
Job.belongsTo(User, { foreignKey: "createdBy", as: "creator" });
