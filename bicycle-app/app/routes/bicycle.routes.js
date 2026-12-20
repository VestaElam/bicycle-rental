const controller = require("../controllers/bicycle.controller");
module.exports = (app, path) => require("./crud.routes")(app, path, controller);
