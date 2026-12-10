"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("veiculos", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      placa: {
        allowNull: false,
        type: Sequelize.STRING(10),
        unique: true,
      },
      modelo: {
        allowNull: false,
        type: Sequelize.STRING(100),
      },
      categoria: {
        allowNull: false,
        type: Sequelize.STRING(10),
      },
      status: {
        allowNull: false,
        type: Sequelize.ENUM("DISPONIVEL", "EM_USO", "MANUTENCAO", "INATIVO"),
        defaultValue: "DISPONIVEL",
      },
      criado_em: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("veiculos");
  },
};
