"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("aulas", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      data_hora: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      tipo: {
        allowNull: false,
        type: Sequelize.ENUM("TEORICA", "PRATICA"),
      },
      status: {
        allowNull: false,
        type: Sequelize.ENUM("AGENDADA", "CONCLUIDA", "CANCELADA", "FALTA"),
        defaultValue: "AGENDADA",
      },
      id_aluno: {
        allowNull: false,
        type: Sequelize.INTEGER,
        references: {
          model: "alunos",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT",
      },
      id_instrutor: {
        allowNull: false,
        type: Sequelize.INTEGER,
        references: {
          model: "instrutores",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT",
      },
      id_veiculo: {
        allowNull: true,
        type: Sequelize.INTEGER,
        references: {
          model: "veiculos",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT",
      },
    });

    await queryInterface.addIndex("aulas", ["data_hora"], {
      name: "idx_aulas_data_hora",
    });
    await queryInterface.addIndex("aulas", ["id_aluno"], {
      name: "idx_aulas_aluno",
    });
    await queryInterface.addIndex("aulas", ["id_instrutor"], {
      name: "idx_aulas_instrutor",
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("aulas");
  },
};
