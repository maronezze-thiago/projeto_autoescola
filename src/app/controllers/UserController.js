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
    const verifyUser = await Alunos.findOne({
      where: {
        [Op.or]: [{ email: req.body.email }, { cpf: req.body.cpf }],
      },
    });

    if (verifyUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await Alunos.create(req.body);

    if (!user) {
      return res.status(400).json({ message: "Failed to create a user" });
    }

    return res.send({ message: "User create success!" });
  }

  async update(req, res) {
    const {
      nome,
      telefone,
      categoria_cnh,
      old_password,
      new_password,
      confirm_new_password,
    } = req.body;

    const user = await Alunos.findOne({
      where: {
        id: req.userId,
      },
    });

    if (!user) {
      return res.status(400).json({ message: "User not exists!" });
    }

    let encryptedPassword = "";

    if (old_password) {
      if (!(await user.checkPassword(old_password))) {
        return res
          .status(400)
          .json({ message: "Old password does not match!" });
      }

      if (!new_password || !confirm_new_password) {
        return res.status(400).json({
          message:
            "We need a new password and confimed new password attributes",
        });
      }

      if (new_password !== confirm_new_password) {
        return res.status(400).json({
          message: "New password and confirmed password does not match!",
        });
      }

      encryptedPassword = await bcryptjs.hash(new_password, 8);
    }

    await Alunos.update(
      {
        nome: nome || user.nome,
        categoria_cnh: categoria_cnh || user.categoria_cnh,
        password_hash: encryptedPassword || user.password_hash,
      },
      {
        where: { id: user.id },
      },
    );

    return res.status(200).json({ message: "User update!" });
  }

  async delete(req, res) {
    const userToDelete = await Alunos.findOne({
      where: {
        id: req.userId,
      },
    });

    if (!userToDelete) {
      return res.status(400).json({ message: "User not exists" });
    }

    await Alunos.destroy({
      where: { id: req.userId },
    });

    return res.status(200).json({ message: "User deleted" });
  }

  async userProfile(req, res) {
    const user = await Alunos.findOne({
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

    if (!user) {
      return res.status(400).json({ message: "User not exists" });
    }

    return res.status(200).json(user);
  }

  async trajectory(req, res) {
    const user = await Alunos.findOne({
      attributes: ["id", "nome", "categoria_cnh", "etapa_atual"],
      where: { id: req.userId },
      include: [
        { model: Aulas, as: "aulas" },
        { model: Exames, as: "exames" },
      ],
    });

    if (!user) {
      return res.status(400).json({ message: "User not exists" });
    }

    return res.status(200).json({ user, etapas: ETAPAS });
  }

  async advanceStage(req, res) {
    const user = await Alunos.findOne({
      where: { id: req.userId },
    });

    if (!user) {
      return res.status(400).json({ message: "User not exists" });
    }

    const idx = ETAPAS.indexOf(user.etapa_atual);
    const proximaEtapa =
      req.body.etapa_atual || ETAPAS[idx === -1 ? 1 : idx + 1];

    if (!proximaEtapa || !ETAPAS.includes(proximaEtapa)) {
      return res.status(400).json({ message: "Invalid stage" });
    }

    await Alunos.update(
      { etapa_atual: proximaEtapa },
      { where: { id: user.id } },
    );

    return res.status(200).json({ etapa_atual: proximaEtapa });
  }
}

module.exports = new UserController();
