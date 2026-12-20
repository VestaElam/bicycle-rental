const db = require("../models");
module.exports = require("./crud.controller")(db.bicycle, "bicycle_id");

const Station = db.station;
const { QueryTypes } = require("sequelize");

// Получить название пункта проката по идентификатору велосипеда
module.exports.getStationName = (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
    return res.status(400).send({ message: "Некорректный идентификатор велосипеда." });
  }

  db.sequelize.query(
    `SELECT s.station_name
     FROM station s
     JOIN bicycle b ON s.station_id = b.station_id
     WHERE b.bicycle_id = ${id}`,
    { type: QueryTypes.SELECT }
  )
    .then(result => {
      if (result.length === 0) {
        return res.status(404).send({ message: "Велосипед не найден." });
      }
      res.send(result[0]);
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

// Получить запись о пункте проката с маппингом на модель Station
module.exports.getStation = (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
    return res.status(400).send({ message: "Некорректный идентификатор велосипеда." });
  }

  db.sequelize.query(
    `SELECT s.*
     FROM station s
     JOIN bicycle b ON s.station_id = b.station_id
     WHERE b.bicycle_id = ${id}`,
    { model: Station, mapToModel: true, type: QueryTypes.SELECT }
  )
    .then(result => {
      if (result.length === 0) {
        return res.status(404).send({ message: "Велосипед не найден." });
      }
      res.send(result[0]);
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

// Получить запись о пункте проката с параметром замещения
module.exports.getStationSafe = (req, res) => {
  const id = req.params.id;

  db.sequelize.query(
    "SELECT s.* FROM station s JOIN bicycle b ON s.station_id = b.station_id WHERE b.bicycle_id = :id",
    {
      model: Station,
      mapToModel: true,
      replacements: { id: id },
      type: QueryTypes.SELECT
    }
  )
    .then(result => {
      if (result.length === 0) {
        return res.status(404).send({ message: "Велосипед не найден." });
      }
      res.send(result[0]);
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

// Получить самые популярные велосипеды по количеству прокатов
module.exports.getTopBicycles = (req, res) => {
  const limit = Number(req.query.limit || 5);

  if (!Number.isInteger(limit) || limit < 1) {
    return res.status(400).send({ message: "Некорректное количество велосипедов." });
  }

  db.sequelize.query(
    `SELECT b.*, COUNT(rb.rental_id) AS rental_count
     FROM bicycle b
     JOIN rental_bicycle rb ON b.bicycle_id = rb.bicycle_id
     GROUP BY b.bicycle_id
     ORDER BY rental_count DESC, b.bicycle_id
     LIMIT :limit`,
    {
      model: db.bicycle,
      mapToModel: true,
      replacements: { limit: limit },
      type: QueryTypes.SELECT
    }
  )
    .then(result => res.send(result))
    .catch(err => res.status(500).send({ message: err.message }));
};
