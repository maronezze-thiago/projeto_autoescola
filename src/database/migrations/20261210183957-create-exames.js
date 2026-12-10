"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("exames", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      tipo: {
        allowNull: false,
        type: Sequelize.ENUM("MEDICO", "PSICOTECNICO", "TEORICO", "PRATICO"),
      },
      data: {
        allowNull: false,
        type: Sequelize.DATEONLY,
      },
      resultado: {
        allowNull: false,
        type: Sequelize.ENUM("APROVADO", "REPROVADO", "PENDENTE", "AUSENTE"),
        defaultValue: "PENDENTE",
      },
      id_aluno: {
        allowNull: false,
        type: Sequelize.INTEGER,
        references: {
          model: "alunos",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
    });

    await queryInterface.addIndex("exames", ["id_aluno", "data"], {
      name: "idx_exames_aluno_data",
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("exames");
  },
};
