const Sequelize = require("sequelize");
const { Model } = require("sequelize");

class Aulas extends Model {
  static init(sequelize) {
    super.init(
      {
        data_hora: Sequelize.DATE,
        tipo: Sequelize.ENUM("TEORICA", "PRATICA"),
        status: Sequelize.ENUM("AGENDADA", "CONCLUIDA", "CANCELADA", "FALTA"),
        id_aluno: Sequelize.INTEGER,
        id_instrutor: Sequelize.INTEGER,
        id_veiculo: Sequelize.INTEGER,
      },
      {
        sequelize,
        tableName: "aulas",
        timestamps: false,
      },
    );

    return this;
  }

  static associate(models) {
    this.belongsTo(models.Alunos, {
      foreignKey: "id_aluno",
      as: "aluno",
    });
    this.belongsTo(models.Instrutores, {
      foreignKey: "id_instrutor",
      as: "instrutor",
    });
    this.belongsTo(models.Veiculos, {
      foreignKey: "id_veiculo",
      as: "veiculo",
    });
  }
}

module.exports = Aulas;
