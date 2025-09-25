module.exports = (sequelize, Sequelize) => {
    var seed = sequelize.define('seed', {
        id: {
            type: Sequelize.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        name: {
            type: Sequelize.STRING,
            allowNull: false
        },

        season: {
            type: Sequelize.STRING,
            allowNull: false
        },
        sun: {
            type: Sequelize.STRING,
            allowNull: false
        },
        water: {
            type: Sequelize.STRING,
            allowNull: false
        },
        price: {
            type: Sequelize.INTEGER,
            allowNull: false
        },
        photo:{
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
    return seed;
};
