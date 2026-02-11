const { DataTypes } = require('sequelize');
const sequelize = require('../../../config/database');
const User = require('../../user/model/user.model');

const Meeting = sequelize.define('Meeting', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: User,
            key: 'id',
        },
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    startTime: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    endTime: {
        type: DataTypes.DATE,
        allowNull: false,
    },
}, {
    timestamps: true,
    tableName: 'meetings',
    indexes: [
        {
            unique: false,
            fields: ['userId', 'startTime', 'endTime'],
        },
    ],
});

// Define Review Associations
User.hasMany(Meeting, { foreignKey: 'userId' });
Meeting.belongsTo(User, { foreignKey: 'userId' });

module.exports = Meeting;
