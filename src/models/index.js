import { sequelize } from "../config/index.js";
import Case from "./Case.js";
import PendingCase from "./PendingCase.js";

const db = {};

db.sequelize = sequelize;
db.Case = Case;
db.PendingCase = PendingCase;

export default db;
