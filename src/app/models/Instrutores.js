const Sequelize = require("sequelize");
const { Model } = require("sequelize");

class Instrutores extends Model {
  static init(sequelize) {
    super.init(
      {
        nome: Sequelize.STRING,
        cpf: Sequelize.CHAR(11),
        telefone: Sequelize.STRING,
        categoria_habilitada: Sequelize.STRING,
        status: Sequelize.ENUM("ATIVO", "FERIAS", "AFASTADO", "INATIVO"),
        criado_em: Sequelize.DATE,
      },
      {
        sequelize,
        tableName: "instrutores",
        timestamps: false,
      },
    );

    return this;
  }

  static associate(models) {
    this.hasMany(models.Aulas, {
      foreignKey: "id_instrutor",
      as: "aulas",
    });
  }
}

module.exports = Instrutores;
