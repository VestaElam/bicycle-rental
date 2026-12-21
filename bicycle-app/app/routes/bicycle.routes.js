const controller = require("../controllers/bicycle.controller");
module.exports = (app, path) => {
  /**
   * @swagger
   * tags:
   *   name: Bicycles
   *   description: Велосипеды
   */
  /**
   * @swagger
   * /api/bicycles:
   *   get:
   *     summary: Получить все велосипеды
   *     tags: [Bicycles]
   *     responses:
   *       200:
   *         description: Список велосипедов
   */
  app.get(`${path}/top`, controller.getTopBicycles);
  app.get(`${path}/:id/stationname`, controller.getStationName);
  app.get(`${path}/:id/station`, controller.getStation);
  app.get(`${path}/:id/stationsafe`, controller.getStationSafe);
  require("./crud.routes")(app, path, controller);
};
