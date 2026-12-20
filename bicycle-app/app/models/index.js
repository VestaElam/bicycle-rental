const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  port: dbConfig.port,
  define: {
    underscored: true
  },
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Импорт моделей
db.client = require("./client.model.js")(sequelize, Sequelize);
db.bicycle = require("./bicycle.model.js")(sequelize, Sequelize);
db.station = require("./station.model.js")(sequelize, Sequelize);
db.tariffVersion = require("./tariff-version.model.js")(sequelize, Sequelize);
db.rental = require("./rental.model.js")(sequelize, Sequelize);
db.rentalBicycle = require("./rental-bicycle.model.js")(sequelize, Sequelize);

// Подключение связей
require("./references.model.js")(db);

module.exports = db;
