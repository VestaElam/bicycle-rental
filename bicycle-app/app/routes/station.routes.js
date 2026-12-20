const controller = require("../controllers/station.controller");
module.exports = (app, path) => require("./crud.routes")(app, path, controller);
