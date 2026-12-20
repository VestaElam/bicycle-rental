const db = require("../models");
module.exports = require("./crud.controller")(db.bicycle, "bicycle_id");
