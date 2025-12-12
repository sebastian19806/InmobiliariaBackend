// models/index.js
const sequelize = require('../config/db');
const User = require('./User');
const Property = require('./Property');
const Favorite = require('./Favorite');

// Associations
User.hasMany(Property, { foreignKey: 'UserId', as: 'properties' });
Property.belongsTo(User, { foreignKey: 'UserId', as: 'owner' });

// Many-to-many via Favorite (or simplemente N:N)
User.belongsToMany(Property, { through: Favorite, as: 'favoriteProperties', foreignKey: 'UserId' });
Property.belongsToMany(User, { through: Favorite, as: 'usersWhoFavorited', foreignKey: 'PropertyId' });

module.exports = {
  sequelize,
  User,
  Property,
  Favorite
};
