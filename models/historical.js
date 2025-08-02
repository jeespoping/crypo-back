const { DataTypes } = require("sequelize");
module.exports = (sequelize) => {
  const Historical = sequelize.define(
    "HistoricalData",
    {
      coinId: { type: DataTypes.STRING, allowNull: false },
      timestamp: { type: DataTypes.DATE, allowNull: false },
      price: { type: DataTypes.FLOAT, allowNull: false },
      volume: { type: DataTypes.FLOAT, allowNull: false },
    },
    {
      timestamps: true,
      createdAt: "createdAt",
      updatedAt: "updatedAt",
    }
  );
  return Historical;
};
