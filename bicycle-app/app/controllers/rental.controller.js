const db = require("../models");
module.exports = require("./crud.controller")(db.rental, "rental_id");
