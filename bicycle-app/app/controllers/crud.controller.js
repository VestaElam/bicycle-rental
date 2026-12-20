function createCrudController(Model, primaryKey) {
  return {
    create(req, res) { Model.create(req.body).then(data => res.send(data)).catch(err => res.status(500).send({ message: err.message })); },
    findAll(req, res) { Model.findAll().then(data => res.send(data)).catch(err => res.status(500).send({ message: err.message })); },
    findOne(req, res) { Model.findByPk(req.params.id).then(data => data ? res.send(data) : res.status(404).send({ message: "Запись не найдена." })).catch(err => res.status(500).send({ message: err.message })); },
    update(req, res) { Model.update(req.body, { where: { [primaryKey]: req.params.id } }).then(([count]) => count === 1 ? res.send({ message: "Запись успешно обновлена." }) : res.status(404).send({ message: "Запись не найдена." })).catch(err => res.status(500).send({ message: err.message })); },
    delete(req, res) { Model.destroy({ where: { [primaryKey]: req.params.id } }).then(count => count === 1 ? res.send({ message: "Запись успешно удалена." }) : res.status(404).send({ message: "Запись не найдена." })).catch(err => res.status(500).send({ message: err.message })); },
    deleteAll(req, res) { Model.destroy({ where: {}, truncate: false }).then(count => res.send({ message: `Удалено записей: ${count}.` })).catch(err => res.status(500).send({ message: err.message })); }
  };
}
module.exports = createCrudController;
