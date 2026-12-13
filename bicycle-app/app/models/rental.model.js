module.exports = (sequelize, Sequelize) => {
  const Rental = sequelize.define("rental", {
    rental_id: { type: Sequelize.INTEGER, primaryKey: true, allowNull: false },
    client_id: { type: Sequelize.INTEGER, allowNull: false },
    tariff_version_id: { type: Sequelize.INTEGER, allowNull: false },
    pickup_station_id: { type: Sequelize.INTEGER, allowNull: false },
    return_station_id: { type: Sequelize.INTEGER },
    started_at: { type: Sequelize.DATE, allowNull: false },
    planned_end_at: { type: Sequelize.DATE, allowNull: false },
    returned_at: { type: Sequelize.DATE },
    rental_status: { type: Sequelize.STRING(30), allowNull: false },
    total_amount: { type: Sequelize.DECIMAL(12, 2) },
    paid_at: { type: Sequelize.DATE },
    payment_method: { type: Sequelize.STRING(20) }
  }, {
    freezeTableName: true
  });
  return Rental;
};
