const db = require("../models");
const Client = db.client;

exports.create = (req, res) => {
  Client.create(req.body).then(data => res.send(data)).catch(err => res.status(500).send({ message: err.message }));
};
exports.findAll = (req, res) => {
  Client.findAll().then(data => res.send(data)).catch(err => res.status(500).send({ message: err.message }));
};
exports.findOne = (req, res) => {
  Client.findByPk(req.params.id).then(data => data ? res.send(data) : res.status(404).send({ message: "Клиент не найден." })).catch(err => res.status(500).send({ message: err.message }));
};
exports.update = (req, res) => {
  Client.update(req.body, { where: { client_id: req.params.id } }).then(([count]) => count === 1 ? res.send({ message: "Клиент обновлён." }) : res.status(404).send({ message: "Клиент не найден." })).catch(err => res.status(500).send({ message: err.message }));
};
exports.delete = (req, res) => {
  Client.destroy({ where: { client_id: req.params.id } }).then(count => count === 1 ? res.send({ message: "Клиент удалён." }) : res.status(404).send({ message: "Клиент не найден." })).catch(err => res.status(500).send({ message: err.message }));
};
exports.deleteAll = (req, res) => {
  Client.destroy({ where: {}, truncate: false }).then(count => res.send({ message: `Удалено клиентов: ${count}.` })).catch(err => res.status(500).send({ message: err.message }));
};

const { QueryTypes } = require("sequelize");

// Получить список велосипедов, которые брал напрокат клиент
exports.getBicyclesByClient = (req, res) => {
  const id = req.params.id;

  db.sequelize.query(
    `SELECT DISTINCT b.*
     FROM bicycle b
     JOIN rental_bicycle rb ON b.bicycle_id = rb.bicycle_id
     JOIN rental r ON rb.rental_id = r.rental_id
     WHERE r.client_id = :id
     ORDER BY b.bicycle_id`,
    {
      model: db.bicycle,
      mapToModel: true,
      replacements: { id: id },
      type: QueryTypes.SELECT
    }
  )
    .then(result => res.send(result))
    .catch(err => res.status(500).send({ message: err.message }));
};
