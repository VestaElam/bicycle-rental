module.exports = (sequelize, Sequelize) => {
  const TariffVersion = sequelize.define("tariff_version", {
    tariff_version_id: { type: Sequelize.INTEGER, primaryKey: true, allowNull: false },
    tariff_code: {
      type: Sequelize.STRING(40),
      allowNull: false,
      unique: "tariff_version_tariff_code_valid_from_key"
    },
    valid_from: {
      type: Sequelize.DATE,
      allowNull: false,
      unique: "tariff_version_tariff_code_valid_from_key"
    },
    valid_to: { type: Sequelize.DATE },
    hourly_rate: { type: Sequelize.DECIMAL(12, 2), allowNull: false }
  }, {
    freezeTableName: true
  });
  return TariffVersion;
};
