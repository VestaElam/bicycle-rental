const db = require("../models");
module.exports = require("./crud.controller")(db.rental, "rental_id");

const { QueryTypes } = require("sequelize");

// Получить оплаченные прокаты за дату и общую выручку за эту дату
module.exports.getRevenueByDate = (req, res) => {
  const date = req.query.date;

  if (!date) {
    return res.status(400).send({ message: "Укажите дату в параметре date." });
  }

  db.sequelize.query(
    `SELECT r.*, SUM(r.total_amount) OVER () AS revenue
     FROM rental r
     WHERE CAST(r.paid_at AS DATE) = :date
     ORDER BY r.rental_id`,
    {
      model: db.rental,
      mapToModel: true,
      replacements: { date: date },
      type: QueryTypes.SELECT
    }
  )
    .then(result => res.send(result))
    .catch(err => res.status(500).send({ message: err.message }));
};
