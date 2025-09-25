module.exports = (sequelize, Sequelize) => {
    var care_instruction = sequelize.define('care_instruction', {
        id: {
            type: Sequelize.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        watering_frequency: {
            type: Sequelize.STRING,
            allowNull: false
        },

        light_requirement: {
            type: Sequelize.STRING,
            allowNull: false
        },
        temperature_range: {
            type: Sequelize.STRING,
            allowNull: false
        },
        humidity_level: {
            type: Sequelize.STRING,
            allowNull: false
        },
        fertilization_schedule: {
            type: Sequelize.STRING,
            allowNull: false
        },
        plantId: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'plants', // Table name (should match the actual table name in DB)
                key: 'id'
            },

        }
    });
    return care_instruction;
};
