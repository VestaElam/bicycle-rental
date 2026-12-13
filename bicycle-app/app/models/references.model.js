module.exports = (db) => {
  // Пункт проката → велосипед
  db.station.hasMany(db.bicycle, { foreignKey: "station_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });
  db.bicycle.belongsTo(db.station, { foreignKey: "station_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });

  // Клиент → прокат
  db.client.hasMany(db.rental, { foreignKey: "client_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });
  db.rental.belongsTo(db.client, { foreignKey: "client_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });

  // Версия тарифа → прокат
  db.tariffVersion.hasMany(db.rental, { foreignKey: "tariff_version_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });
  db.rental.belongsTo(db.tariffVersion, { foreignKey: "tariff_version_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });

  // Пункт выдачи → прокат
  db.station.hasMany(db.rental, {
    as: "pickupRentals",
    foreignKey: "pickup_station_id",
    onDelete: "RESTRICT",
    onUpdate: "NO ACTION"
  });
  db.rental.belongsTo(db.station, {
    as: "pickupStation",
    foreignKey: "pickup_station_id",
    onDelete: "RESTRICT",
    onUpdate: "NO ACTION"
  });

  // Пункт возврата → прокат
  db.station.hasMany(db.rental, {
    as: "returnRentals",
    foreignKey: "return_station_id",
    onDelete: "RESTRICT",
    onUpdate: "NO ACTION"
  });
  db.rental.belongsTo(db.station, {
    as: "returnStation",
    foreignKey: "return_station_id",
    onDelete: "RESTRICT",
    onUpdate: "NO ACTION"
  });

  // Прокат ↔ велосипед через запись о велосипеде в прокате
  db.rental.hasMany(db.rentalBicycle, { foreignKey: "rental_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });
  db.rentalBicycle.belongsTo(db.rental, { foreignKey: "rental_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });

  db.bicycle.hasMany(db.rentalBicycle, { foreignKey: "bicycle_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });
  db.rentalBicycle.belongsTo(db.bicycle, { foreignKey: "bicycle_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });
};
