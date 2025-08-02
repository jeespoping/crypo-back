const sequelize = require('../config/database');
const User = require('./user')(sequelize);
const Watch = require('./whatch')(sequelize);
const Historical = require('./historical')(sequelize);

User.hasMany(Watch, { foreignKey: 'userId' });
Watch.belongsTo(User, { foreignKey: 'userId' });

module.exports = { sequelize, User, Watch, Historical };