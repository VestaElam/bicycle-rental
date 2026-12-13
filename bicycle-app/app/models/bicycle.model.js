module.exports = (sequelize, Sequelize) => {
  const Bicycle = sequelize.define("bicycle", {
    bicycle_id: { type: Sequelize.INTEGER, primaryKey: true, allowNull: false },
    inventory_no: { type: Sequelize.STRING(40), allowNull: false, unique: true },
    model: { type: Sequelize.STRING(100), allowNull: false },
    bicycle_type: { type: Sequelize.STRING(100), allowNull: false },
    bicycle_status: { type: Sequelize.STRING(20), allowNull: false },
    station_id: { type: Sequelize.INTEGER, allowNull: false }
  }, {
    freezeTableName: true
  });
  return Bicycle;
};
