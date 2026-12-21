const controller = require("../controllers/rental-bicycle.controller");
module.exports = (app, path) => {
  /**
   * @swagger
   * tags:
   *   name: RentalBicycles
   *   description: Велосипеды в прокате
   */
  app.post(path, controller.create);
  app.get(path, controller.findAll);
  app.get(`${path}/:rental_id/:bicycle_id`, controller.findOne);
  app.put(`${path}/:rental_id/:bicycle_id`, controller.update);
  app.delete(`${path}/:rental_id/:bicycle_id`, controller.delete);
  app.delete(path, controller.deleteAll);
};
