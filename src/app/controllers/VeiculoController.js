const Veiculos = require("../models/Veiculos");
const Aulas = require("../models/Aulas");

const STATUS_VALIDOS = ["DISPONIVEL", "EM_USO", "MANUTENCAO", "INATIVO"];

class VeiculoController {
  async create(req, res) {
    try {
      const { placa, modelo, categoria, status } = req.body;

      if (!placa || !modelo || !categoria) {
        return res.status(400).json({
          message: "Informe placa, modelo e categoria",
        });
      }

      const placaNormalizada = placa.trim().toUpperCase();

      const veiculoExistente = await Veiculos.findOne({
        where: { placa: placaNormalizada },
      });

      if (veiculoExistente) {
        return res
          .status(400)
          .json({ message: "Já existe um veículo cadastrado com essa placa" });
      }

      const statusFinal = status || "DISPONIVEL";
      if (!STATUS_VALIDOS.includes(statusFinal)) {
        return res.status(400).json({
          message: "Status inválido",
          permitidos: STATUS_VALIDOS,
        });
      }

      const veiculo = await Veiculos.create({
        placa: placaNormalizada,
        modelo,
        categoria,
        status: statusFinal,
        criado_em: new Date(),
      });

      return res.status(201).json(veiculo);
    } catch (error) {
      return res.status(500).json({
        message: "Erro ao cadastrar veículo",
        detalhe: error.message,
      });
    }
  }

  async index(req, res) {
    try {
      const { categoria, status } = req.query;
      const where = {};

      if (categoria) where.categoria = categoria;
      if (status) where.status = status;

      const veiculos = await Veiculos.findAll({
        where,
        order: [["id", "ASC"]],
      });

      return res.status(200).json(veiculos);
    } catch (error) {
      return res.status(500).json({
        message: "Erro ao listar veículos",
        detalhe: error.message,
      });
    }
  }

  async show(req, res) {
    try {
      const { id } = req.params;

      const veiculo = await Veiculos.findByPk(id, {
        include: [{ model: Aulas, as: "aulas" }],
      });

      if (!veiculo) {
        return res.status(404).json({ message: "Veículo não encontrado" });
      }

      return res.status(200).json(veiculo);
    } catch (error) {
      return res.status(500).json({
        message: "Erro ao buscar veículo",
        detalhe: error.message,
      });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const { placa, modelo, categoria, status } = req.body;

      const veiculo = await Veiculos.findByPk(id);

      if (!veiculo) {
        return res.status(404).json({ message: "Veículo não encontrado" });
      }

      let placaNormalizada = veiculo.placa;
      if (placa) {
        placaNormalizada = placa.trim().toUpperCase();
        if (placaNormalizada !== veiculo.placa) {
          const placaEmUso = await Veiculos.findOne({
            where: { placa: placaNormalizada },
          });
          if (placaEmUso) {
            return res.status(400).json({
              message: "Essa placa já está em uso por outro veículo",
            });
          }
        }
      }

      if (status && !STATUS_VALIDOS.includes(status)) {
        return res.status(400).json({
          message: "Status inválido",
          permitidos: STATUS_VALIDOS,
        });
      }

      await veiculo.update({
        placa: placaNormalizada,
        modelo: modelo ?? veiculo.modelo,
        categoria: categoria ?? veiculo.categoria,
        status: status ?? veiculo.status,
      });

      return res.status(200).json(veiculo);
    } catch (error) {
      return res.status(500).json({
        message: "Erro ao atualizar veículo",
        detalhe: error.message,
      });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;

      const veiculo = await Veiculos.findByPk(id);

      if (!veiculo) {
        return res.status(404).json({ message: "Veículo não encontrado" });
      }

      await veiculo.destroy();

      return res.status(200).json({ message: "Veículo removido com sucesso" });
    } catch (error) {
      return res.status(500).json({
        message: "Erro ao remover veículo",
        detalhe: error.message,
      });
    }
  }
}

module.exports = new VeiculoController();
