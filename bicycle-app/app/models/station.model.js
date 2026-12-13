module.exports = (sequelize, Sequelize) => {
  const Station = sequelize.define("station", {
    station_name: {
      type: Sequelize.STRING
    },
    address: {
      type: Sequelize.STRING
    }
  });
  return Station;
};
