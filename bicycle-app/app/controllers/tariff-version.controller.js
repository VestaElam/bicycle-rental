const db = require("../models");
module.exports = require("./crud.controller")(db.tariffVersion, "tariff_version_id");
