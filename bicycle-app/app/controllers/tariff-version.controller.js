const db = require("../models");
module.exports = require("./crud.controller")(db.tariffVersion, "tariff_version_id");

const { QueryTypes } = require("sequelize");

// Получить статистику прокатов по версии тарифа
module.exports.getRentalStatsByTariff = (req, res) => {
  const id = req.params.id;

  db.sequelize.query(
    `SELECT t.*, COUNT(r.rental_id) AS rental_count,
            COALESCE(SUM(r.total_amount) FILTER (WHERE r.paid_at IS NOT NULL), 0) AS revenue
     FROM tariff_version t
     LEFT JOIN rental r ON t.tariff_version_id = r.tariff_version_id
     WHERE t.tariff_version_id = :id
     GROUP BY t.tariff_version_id`,
    {
      model: db.tariffVersion,
      mapToModel: true,
      replacements: { id: id },
      type: QueryTypes.SELECT
    }
  )
    .then(result => {
      if (result.length === 0) {
        return res.status(404).send({ message: "Версия тарифа не найдена." });
      }
      res.send(result[0]);
    })
    .catch(err => res.status(500).send({ message: err.message }));
};
