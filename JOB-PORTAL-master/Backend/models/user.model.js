import { DataTypes, Model } from "sequelize";
import { sequelize } from "../utils/db.js";

export class User extends Model {}

User.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    fullname: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    phoneNumber: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    pancard: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    adharcard: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    role: {
      type: DataTypes.ENUM("Student", "Recruiter"),
      allowNull: false,
      defaultValue: "Student",
    },
    bio: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    skills: {
      // Store as comma-separated string
      type: DataTypes.TEXT,
      allowNull: true,
      get() {
        const raw = this.getDataValue("skills");
        if (!raw) return [];
        return raw.split(",").map((s) => s.trim()).filter(Boolean);
      },
      set(val) {
        if (Array.isArray(val)) {
          this.setDataValue("skills", val.join(","));
        } else {
          this.setDataValue("skills", val || "");
        }
      },
    },
    resume: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    resumeOriginalname: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    profilePhoto: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: "",
    },
  },
  {
    sequelize,
    modelName: "User",
    tableName: "users",
    timestamps: true,
  }
);
