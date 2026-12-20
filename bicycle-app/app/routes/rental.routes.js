const controller = require("../controllers/rental.controller");
module.exports = (app, path) => require("./crud.routes")(app, path, controller);
