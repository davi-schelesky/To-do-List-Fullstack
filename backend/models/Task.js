const { DataTypes } = require('sequelize')
const db = require('../config/conn')
const User = require('./User')

const Task = db.define('Task', {
    title: {
        type: DataTypes.STRING,
        allowNull: false,
        require: true
    },
    description: {
        type: DataTypes.STRING,
        allowNull: false,
        require: true
    },
    completed: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        require: true
    }
})

// Relacionamento das tabelas ( o sequelize add o id do User a Task automaticamente 🙌)
Task.belongsTo(User);
User.hasMany(Task);

module.exports = Task;