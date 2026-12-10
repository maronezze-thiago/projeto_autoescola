"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("instrutores", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      nome: {
        allowNull: false,
        type: Sequelize.STRING(120),
      },
      cpf: {
        allowNull: false,
        type: Sequelize.CHAR(11),
        unique: true,
      },
      telefone: {
        allowNull: false,
        type: Sequelize.STRING(20),
      },
      categoria_habilitada: {
        allowNull: false,
        type: Sequelize.STRING(10),
      },
      status: {
        allowNull: false,
        type: Sequelize.ENUM("ATIVO", "FERIAS", "AFASTADO", "INATIVO"),
        defaultValue: "ATIVO",
      },
      criado_em: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("instrutores");
  },
};
