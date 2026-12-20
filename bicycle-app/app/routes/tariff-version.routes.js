const controller = require("../controllers/tariff-version.controller");
module.exports = (app, path) => require("./crud.routes")(app, path, controller);
