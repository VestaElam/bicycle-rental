const db = require("../models");
module.exports = require("./crud.controller")(db.station, "station_id");
