module.exports = (sequelize, Sequelize) => {
  const Station = sequelize.define("station", {
    station_id: { type: Sequelize.INTEGER, primaryKey: true, allowNull: false },
    station_name: { type: Sequelize.STRING(100), allowNull: false },
    address: { type: Sequelize.STRING(256), allowNull: false },
    opening_hours: { type: Sequelize.STRING(100), allowNull: false },
    phone: { type: Sequelize.STRING(20), allowNull: false }
  }, {
    freezeTableName: true
  });
  return Station;
};
