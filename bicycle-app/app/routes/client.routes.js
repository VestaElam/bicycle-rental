const controller = require("../controllers/client.controller");
module.exports = (app, path) => {
  /**
   * @swagger
   * tags:
   *   name: Clients
   *   description: Клиенты
   */
  app.get(`${path}/:id/bicycles`, controller.getBicyclesByClient);
  require("./crud.routes")(app, path, controller);
};
