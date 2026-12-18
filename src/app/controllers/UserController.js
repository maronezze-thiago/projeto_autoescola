const Alunos = require("../models/Alunos");
const Aulas = require("../models/Aulas");
const Exames = require("../models/Exames");
const { Op } = require("sequelize");
const bcryptjs = require("bcryptjs");

const ETAPAS = [
  "CADASTRO",
  "EXAME_MEDICO",
  "PSICOTECNICO",
  "TEORICO",
  "PRATICO",
  "CONCLUIDO",
];

class UserController {
  async create(req, res) {
    const alunoExistente = await Alunos.findOne({
      where: {
        [Op.or]: [{ email: req.body.email }, { cpf: req.body.cpf }],
      },
    });

    if (alunoExistente) {
      return res.status(400).json({ message: "Aluno já cadastrado" });
    }

    const aluno = await Alunos.create(req.body);

    if (!aluno) {
      return res.status(400).json({ message: "Falha ao cadastrar aluno" });
    }

    return res.status(201).json({ message: "Aluno cadastrado com sucesso!" });
  }

  async update(req, res) {
    const {
      nome,
      categoria_cnh,
      old_password,
      new_password,
      confirm_new_password,
    } = req.body;

    const aluno = await Alunos.findOne({
      where: {
        id: req.userId,
      },
    });

    if (!aluno) {
      return res.status(400).json({ message: "Aluno não encontrado!" });
    }

    let senhaCriptografada = "";

    if (old_password) {
      if (!(await aluno.checkPassword(old_password))) {
        return res.status(400).json({ message: "Senha atual não confere!" });
      }

      if (!new_password || !confirm_new_password) {
        return res.status(400).json({
          message: "Informe a nova senha e a confirmação da nova senha",
        });
      }

      if (new_password !== confirm_new_password) {
        return res.status(400).json({
          message: "Nova senha e confirmação não conferem!",
        });
      }

      senhaCriptografada = await bcryptjs.hash(new_password, 8);
    }

    await Alunos.update(
      {
        nome: nome || aluno.nome,
        categoria_cnh: categoria_cnh || aluno.categoria_cnh,
        password_hash: senhaCriptografada || aluno.password_hash,
      },
      {
        where: { id: aluno.id },
      },
    );

    return res.status(200).json({ message: "Aluno atualizado!" });
  }

  async delete(req, res) {
    const alunoParaRemover = await Alunos.findOne({
      where: {
        id: req.userId,
      },
    });

    if (!alunoParaRemover) {
      return res.status(400).json({ message: "Aluno não encontrado" });
    }

    await Alunos.destroy({
      where: { id: req.userId },
    });

    return res.status(200).json({ message: "Aluno removido" });
  }

  async userProfile(req, res) {
    const aluno = await Alunos.findOne({
      attributes: [
        "id",
        "nome",
        "email",
        "cpf",
        "categoria_cnh",
        "etapa_atual",
      ],
      where: {
        id: req.userId,
      },
    });

    if (!aluno) {
      return res.status(400).json({ message: "Aluno não encontrado" });
    }

    return res.status(200).json(aluno);
  }

  async trajectory(req, res) {
    const aluno = await Alunos.findOne({
      attributes: ["id", "nome", "categoria_cnh", "etapa_atual"],
      where: { id: req.userId },
      include: [
        { model: Aulas, as: "aulas" },
        { model: Exames, as: "exames" },
      ],
    });

    if (!aluno) {
      return res.status(400).json({ message: "Aluno não encontrado" });
    }

    return res.status(200).json({ aluno, etapas: ETAPAS });
  }

  async advanceStage(req, res) {
    const aluno = await Alunos.findOne({
      where: { id: req.userId },
    });

    if (!aluno) {
      return res.status(400).json({ message: "Aluno não encontrado" });
    }

    const idx = ETAPAS.indexOf(aluno.etapa_atual);
    const proximaEtapa =
      req.body.etapa_atual || ETAPAS[idx === -1 ? 1 : idx + 1];

    if (!proximaEtapa || !ETAPAS.includes(proximaEtapa)) {
      return res.status(400).json({ message: "Etapa inválida" });
    }

    await Alunos.update(
      { etapa_atual: proximaEtapa },
      { where: { id: aluno.id } },
    );

    return res.status(200).json({ etapa_atual: proximaEtapa });
  }
}

module.exports = new UserController();
