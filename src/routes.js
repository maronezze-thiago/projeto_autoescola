const { Router } = require("express");
const UserController = require("./app/controllers/UserController");
const routes = new Router();
const schemaValidator = require("./app/middlewares/shcemaValidator");
const userSchema = require("./schema/create.user.schema.json");
const authSchema = require("./schema/auth.schema.json");
const AuthenticationController = require("./app/controllers/AuthenticationController");
const AuthenticationMiddleware = require("./app/middlewares/authentication");

routes.get("/", (req, res) => {
  return res.send({ message: "Connected with sucess!" });
});

// routes.post("/user", schemaValidator(userSchema), UserController.create);
// routes.post(
//   "/auth",
//   schemaValidator(authSchema),
//   AuthenticationController.authenticate,
// );

// routes.use(AuthenticationMiddleware);
// routes.put("/user", UserController.update);
// routes.delete("/user", UserController.delete);
// routes.get("/user-profile", UserController.userProfile);
module.exports = routes;
