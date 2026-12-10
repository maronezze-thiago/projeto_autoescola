require("dotenv").config();
const express = require("express");
const routes = require("./routes");
require("./database/index");

const app = express();

app.use(express.json());
app.use(routes);

app.listen(process.env.PORT, () => {
  console.log("Server is on 🚀");
});
