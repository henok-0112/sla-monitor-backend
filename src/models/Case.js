import { DataTypes } from "sequelize";
import { sequelize } from "../config/index.js";

const Case = sequelize.define(
  "Case",
  {
    case_id: {
      type: DataTypes.INTEGER,
      unique: true,
      allowNull: false,
    },
    bank: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    district: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    branch: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    atm_n: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    case: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    comment: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    technician: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    register_date: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    completed_date: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "cases",
    timestamps: false,
  }
);

Case.associate = (models) => {
  Case.hasMany(models.PendingCase, {
    foreignKey: "case_id",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
};

export default Case;
