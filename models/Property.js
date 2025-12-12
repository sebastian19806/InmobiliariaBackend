// models/Property.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Property = sequelize.define('Property', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  price: { type: DataTypes.DECIMAL(12,2), allowNull: false },
  address: { type: DataTypes.STRING },
  locality: { type: DataTypes.STRING },
  type: { type: DataTypes.STRING },
  status: { type: DataTypes.STRING },
image: {
  type: DataTypes.TEXT("long"), // acepta base64 grande
  allowNull: true,
}

}, {
  tableName: 'properties',
});

module.exports = Property;
