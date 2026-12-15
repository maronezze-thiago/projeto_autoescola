const Sequelize = require("sequelize");
const databaseConfig = require("../configs/db");

const Alunos = require("../app/models/Alunos");
const Instrutores = require("../app/models/Instrutores");
const Veiculos = require("../app/models/Veiculos");
const Aulas = require("../app/models/Aulas");
const Exames = require("../app/models/Exames");

const models = [Alunos, Instrutores, Veiculos, Aulas, Exames];

class Database {
  constructor() {
    this.init();
  }

  init() {
    this.connection = new Sequelize(databaseConfig);

    models
      .map((model) => model.init(this.connection))
      .map(
        (model) => model.associate && model.associate(this.connection.models),
      );
  }
}

module.exports = new Database();
