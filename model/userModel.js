const {Sequelize, DataTypes} = require('sequelize');
const {sequelize} = require('../config/dbConnect.js')

const User = sequelize.define('User', {
  firstname: {
    type: DataTypes.STRING,
    allowNull: false
  },
  lastname : {
    type: DataTypes.STRING

  }
},
{
  tableName: 'users'
});



console.log(User === sequelize.models.User) 

module.exports = User;