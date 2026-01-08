import db from "../models/index.js";

const loadDB = async () => {
  try {
    await db.sequelize.authenticate();
    console.log("Database connected");
    await db.sequelize.sync();
  } catch (error) {
    console.error("DB connection failed:", error);
  }
};

export default loadDB;
