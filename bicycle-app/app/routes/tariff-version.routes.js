const controller = require("../controllers/tariff-version.controller");
module.exports = (app, path) => {
  app.get(`${path}/:id/stats`, controller.getRentalStatsByTariff);
  require("./crud.routes")(app, path, controller);
};
