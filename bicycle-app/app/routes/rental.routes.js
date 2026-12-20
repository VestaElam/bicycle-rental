const controller = require("../controllers/rental.controller");
module.exports = (app, path) => {
  app.get(`${path}/revenue`, controller.getRevenueByDate);
  require("./crud.routes")(app, path, controller);
};
