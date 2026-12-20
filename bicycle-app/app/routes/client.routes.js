const controller = require("../controllers/client.controller");
module.exports = (app, path) => require("./crud.routes")(app, path, controller);
