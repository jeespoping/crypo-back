const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Watch = sequelize.define(
    "Watch",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      coinId: { type: DataTypes.STRING, allowNull: false },
    },
    {
      timestamps: true,
      createdAt: "createdAt",
      updatedAt: "updatedAt",
    }
  );
  return Watch;
};
