module.exports = (sequelize, Sequelize) => {
  const Bicycle = sequelize.define("bicycle", {
    model: {
      type: Sequelize.STRING
    },
    inventory_no: {
      type: Sequelize.STRING
    }
  });
  return Bicycle;
};
