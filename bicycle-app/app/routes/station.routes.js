const controller = require("../controllers/station.controller");
module.exports = (app, path) => {
  app.get(`${path}/stats`, controller.getStationsWithBicycleCount);
  require("./crud.routes")(app, path, controller);
};
