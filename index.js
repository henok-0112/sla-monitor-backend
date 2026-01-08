import app from "./src/app.js";
import loadApp from "./src/bootstrap/index.js";
import { env } from "./src/config/index.js";
import CaseController from "./src/modules/cases/cases.controller.js";

const port = env.PORT;

loadApp();
setInterval(async () => {
  await CaseController.getLatestCase();
}, 10000);

app.listen(port, () => {
  console.log(`App is running on port: ${port}`);
});
