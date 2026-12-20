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
