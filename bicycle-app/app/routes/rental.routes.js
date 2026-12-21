const controller = require("../controllers/rental.controller");
module.exports = (app, path) => {
  /**
   * @swagger
   * tags:
   *   name: Rentals
   *   description: Прокаты велосипедов
   */
  app.get(`${path}/revenue`, controller.getRevenueByDate);
  require("./crud.routes")(app, path, controller);
};
