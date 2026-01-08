import { DataTypes } from "sequelize";
import { sequelize } from "../config/index.js";

const PendingCase = sequelize.define(
  "PendingCase",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    case_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true,
    },
  },
  {
    tableName: "pending_cases",
  }
);

PendingCase.associate = (models) => {
  PendingCase.belongsTo(models.Case, {
    foreignKey: "case_id",
  });
};

export default PendingCase;
