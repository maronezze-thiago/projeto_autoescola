"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("usuarios_sistema", {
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
      login: {
        allowNull: false,
        type: Sequelize.STRING(60),
        unique: true,
      },
      senha_hash: {
        allowNull: false,
        type: Sequelize.STRING(255),
      },
      nivel_acesso: {
        allowNull: false,
        type: Sequelize.ENUM("ADMIN", "ATENDENTE", "INSTRUTOR"),
        defaultValue: "ATENDENTE",
      },
      ativo: {
        allowNull: false,
        type: Sequelize.BOOLEAN,
        defaultValue: true,
      },
      criado_em: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("usuarios_sistema");
  },
};
