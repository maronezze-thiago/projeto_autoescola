const Sequelize = require("sequelize");
const { Model } = require("sequelize");
const bcryptjs = require("bcryptjs");

class Alunos extends Model {
  static init(sequelize) {
    super.init(
      {
        nome: Sequelize.STRING,
        email: Sequelize.STRING,
        password_hash: Sequelize.STRING,
        password: Sequelize.VIRTUAL,
        cpf: Sequelize.CHAR(11),
        categoria_cnh: Sequelize.STRING,
        etapa_atual: Sequelize.STRING,
      },
      {
        sequelize,
        tableName: "alunos",
        timestamps: false,
      },
    );

    this.addHook("beforeSave", async (aluno) => {
      if (aluno.password) {
        aluno.password_hash = await bcryptjs.hash(aluno.password, 8);
      }
    });

    return this;
  }

  checkPassword(password) {
    return bcryptjs.compare(password, this.password_hash);
  }

  static associate(models) {
    this.hasMany(models.Aulas, {
      foreignKey: "id_aluno",
      as: "aulas",
    });
    this.hasMany(models.Exames, {
      foreignKey: "id_aluno",
      as: "exames",
    });
  }
}

module.exports = Alunos;
