const db = require("../models");
module.exports = require("./crud.controller")(db.station, "station_id");

const { QueryTypes } = require("sequelize");

// Получить пункты проката с количеством велосипедов в каждом
module.exports.getStationsWithBicycleCount = (req, res) => {
  const status = req.query.status || null;

  db.sequelize.query(
    `SELECT s.*, COUNT(b.bicycle_id) AS bicycle_count
     FROM station s
     LEFT JOIN bicycle b ON s.station_id = b.station_id
       AND (:status IS NULL OR b.bicycle_status = :status)
     GROUP BY s.station_id
     ORDER BY s.station_id`,
    {
      model: db.station,
      mapToModel: true,
      replacements: { status: status },
      type: QueryTypes.SELECT
    }
  )
    .then(result => res.send(result))
    .catch(err => res.status(500).send({ message: err.message }));
};
