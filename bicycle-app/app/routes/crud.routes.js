function createCrudRoutes(app, path, controller) {
  app.post(path, controller.create);
  app.get(path, controller.findAll);
  app.get(`${path}/:id`, controller.findOne);
  app.put(`${path}/:id`, controller.update);
  app.delete(`${path}/:id`, controller.delete);
  app.delete(path, controller.deleteAll);
}
module.exports = createCrudRoutes;
