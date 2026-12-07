module.exports = (sequelize, DataTypes) => {
  return sequelize.define("Client", {
    client_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false
    },

    full_name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },

    phone: {
      type: DataTypes.STRING(20),
      allowNull: false
    },

    registered_at: {
      type: DataTypes.DATE,
      allowNull: false
    }
  }, {
    tableName: "client",
    timestamps: false
  });
};