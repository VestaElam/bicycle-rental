module.exports = (sequelize, Sequelize) => {
  const RentalBicycle = sequelize.define("rental_bicycle", {
    rental_id: { type: Sequelize.INTEGER, primaryKey: true, allowNull: false },
    bicycle_id: { type: Sequelize.INTEGER, primaryKey: true, allowNull: false },
    return_condition: { type: Sequelize.STRING(256) }
  }, {
    freezeTableName: true
  });
  return RentalBicycle;
};
