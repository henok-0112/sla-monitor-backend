import loadDB from "./database.js";

const loadApp = async () => {
  await loadDB();
};

export default loadApp;
