const controller = require("../controllers/station.controller");
module.exports = (app, path) => {
  /**
   * @swagger
   * tags:
   *   name: Stations
   *   description: Пункты проката
   */
  app.get(`${path}/stats`, controller.getStationsWithBicycleCount);
  require("./crud.routes")(app, path, controller);
};
