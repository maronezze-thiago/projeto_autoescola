const { Router } = require("express");
const UserController = require("./app/controllers/UserController");
const AuthenticationController = require("./app/controllers/AuthenticationController");
const VeiculoController = require("./app/controllers/VeiculoController");

const verifyJwt = require("./app/middlewares/authentication");
const schemaValidator = require("./app/middlewares/schemaValidator");

const createAlunoSchema = require("./schema/create.aluno.schema.json");
const authSchema = require("./schema/auth.schema.json");

const routes = new Router();

// Rotas públicas
routes.post(
  "/alunos",
  schemaValidator(createAlunoSchema),
  UserController.create,
);

routes.post(
  "/sessions",
  schemaValidator(authSchema),
  AuthenticationController.authenticate,
);

routes.post("/veiculos", VeiculoController.create);
routes.get("/veiculos", VeiculoController.index);
routes.get("/veiculos/:id", VeiculoController.show);

// Rotas autenticadas (exigem Bearer Token)
routes.use(verifyJwt);

routes.put("/veiculos/:id", VeiculoController.update);
routes.delete("/veiculos/:id", VeiculoController.delete);

routes.get("/alunos/perfil", UserController.userProfile);
routes.put("/alunos", UserController.update);
routes.delete("/alunos", UserController.delete);

routes.get("/alunos/trajetoria", UserController.trajectory);
routes.patch("/alunos/etapa", UserController.advanceStage);

module.exports = routes;
