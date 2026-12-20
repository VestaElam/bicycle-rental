const db = require("../models");
const RentalBicycle = db.rentalBicycle;

module.exports = {
  create(req, res) {
    RentalBicycle.create(req.body)
      .then((data) => res.send(data))
      .catch((err) => res.status(500).send({ message: err.message }));
  },

  findAll(req, res) {
    RentalBicycle.findAll()
      .then((data) => res.send(data))
      .catch((err) => res.status(500).send({ message: err.message }));
  },

  findOne(req, res) {
    RentalBicycle.findOne({
      where: { rental_id: req.params.rental_id, bicycle_id: req.params.bicycle_id }
    })
      .then((data) => data ? res.send(data) : res.status(404).send({ message: "Связь проката с велосипедом не найдена." }))
      .catch((err) => res.status(500).send({ message: err.message }));
  },

  update(req, res) {
    RentalBicycle.update(req.body, {
      where: { rental_id: req.params.rental_id, bicycle_id: req.params.bicycle_id }
    })
      .then(([count]) => count === 1
        ? res.send({ message: "Связь проката с велосипедом обновлена." })
        : res.status(404).send({ message: "Связь проката с велосипедом не найдена." }))
      .catch((err) => res.status(500).send({ message: err.message }));
  },

  delete(req, res) {
    RentalBicycle.destroy({
      where: { rental_id: req.params.rental_id, bicycle_id: req.params.bicycle_id }
    })
      .then((count) => count === 1
        ? res.send({ message: "Связь проката с велосипедом удалена." })
        : res.status(404).send({ message: "Связь проката с велосипедом не найдена." }))
      .catch((err) => res.status(500).send({ message: err.message }));
  },

  deleteAll(req, res) {
    RentalBicycle.destroy({ where: {}, truncate: false })
      .then((count) => res.send({ message: `Удалено связей: ${count}.` }))
      .catch((err) => res.status(500).send({ message: err.message }));
  }
};
