const controller = require("../controllers/bicycle.controller");
module.exports = (app, path) => {
  app.get(`${path}/top`, controller.getTopBicycles);
  app.get(`${path}/:id/stationname`, controller.getStationName);
  app.get(`${path}/:id/station`, controller.getStation);
  app.get(`${path}/:id/stationsafe`, controller.getStationSafe);
  require("./crud.routes")(app, path, controller);
};
