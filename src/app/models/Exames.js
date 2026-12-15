const Sequelize = require("sequelize");
const { Model } = require("sequelize");

class Exames extends Model {
  static init(sequelize) {
    super.init(
      {
        tipo: Sequelize.ENUM("MEDICO", "PSICOTECNICO", "TEORICO", "PRATICO"),
        data: Sequelize.DATEONLY,
        resultado: Sequelize.ENUM(
          "APROVADO",
          "REPROVADO",
          "PENDENTE",
          "AUSENTE",
        ),
        id_aluno: Sequelize.INTEGER,
      },
      {
        sequelize,
        tableName: "exames",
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
  }
}

module.exports = Exames;
