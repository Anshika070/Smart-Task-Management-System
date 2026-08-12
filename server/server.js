require("dotenv").config();
require("./cron/reminderCron");
const app = require("./app");
const connectDatabase = require("./config/database");

const port = process.env.PORT || 5000;
connectDatabase().then(() => {
  app.listen(port, () => console.log(`Planora API listening on ${port}`));
});
