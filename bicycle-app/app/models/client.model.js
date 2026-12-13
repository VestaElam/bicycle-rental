module.exports = (sequelize, Sequelize) => {
  const Client = sequelize.define("client", {
    client_id: { type: Sequelize.INTEGER, primaryKey: true, allowNull: false },
    full_name: { type: Sequelize.STRING(100), allowNull: false },
    phone: { type: Sequelize.STRING(20), allowNull: false },
    registered_at: { type: Sequelize.DATE, allowNull: false }
  }, {
    freezeTableName: true
  });
  return Client;
};
