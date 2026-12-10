const databaseConfig = require("../configs/db");
const Sequileze = require("sequelize");
const Users = require("../app/models/Users");

const models = [Users];

class Database {
  constructor() {
    this.init();
  }

  init() {
    this.connection = new Sequileze(databaseConfig);

    models.map((model) => model.init(this.connection));
  }
}

module.exports = new Database();
