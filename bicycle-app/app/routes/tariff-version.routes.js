const controller = require("../controllers/tariff-version.controller");
module.exports = (app, path) => {
  /**
   * @swagger
   * tags:
   *   name: Tariffs
   *   description: Версии тарифов
   */
  app.get(`${path}/:id/stats`, controller.getRentalStatsByTariff);
  require("./crud.routes")(app, path, controller);
};
