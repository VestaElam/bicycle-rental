const controller = require("../controllers/client.controller");
module.exports = (app, path) => {
  app.get(`${path}/:id/bicycles`, controller.getBicyclesByClient);
  require("./crud.routes")(app, path, controller);
};
