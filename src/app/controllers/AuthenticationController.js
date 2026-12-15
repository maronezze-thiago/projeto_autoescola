const jwt = require("jsonwebtoken");
const Alunos = require("../models/Alunos");
const { encrypt } = require("../../utils/crypt");

class AuthenticationController {
  async authenticate(req, res) {
    const { email, cpf, password } = req.body;

    let whereClause = {};

    if (email) {
      whereClause = { email };
    } else if (cpf) {
      whereClause = { cpf };
    } else {
      return res.status(401).json({ error: "We need a email or cpf" });
    }

    const user = await Alunos.findOne({
      where: whereClause,
    });

    if (!user) {
      return res.status(401).json({ error: "User not found" });
    }

    if (!(await user.checkPassword(password))) {
      return res.status(401).json({ error: "User not found" });
    }

    const { id, nome, email: userEmail, etapa_atual } = user;

    const { iv, content } = encrypt(id);

    const newId = `${iv}:${content}`;

    const token = jwt.sign({ userId: newId }, process.env.HASH_BCRYPT, {
      expiresIn: process.env.EXPIRE_IN,
    });

    return res.status(200).json({
      user: { id, nome, email: userEmail, etapa_atual },
      token,
    });
  }
}

module.exports = new AuthenticationController();
