const Sequelize = require("sequelize");
const { Model } = require("sequelize");

class Veiculos extends Model {
  static init(sequelize) {
    super.init(
      {
        placa: Sequelize.STRING,
        modelo: Sequelize.STRING,
        categoria: Sequelize.STRING,
        status: Sequelize.ENUM("DISPONIVEL", "EM_USO", "MANUTENCAO", "INATIVO"),
        criado_em: Sequelize.DATE,
      },
      {
        sequelize,
        tableName: "veiculos",
        timestamps: false,
      },
    );

    return this;
  }

  static associate(models) {
    this.hasMany(models.Aulas, {
      foreignKey: "id_veiculo",
      as: "aulas",
    });
  }
}

module.exports = Veiculos;
