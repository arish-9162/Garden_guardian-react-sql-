module.exports = (sequelize, Sequelize) => {
    var plant = sequelize.define('plant', {
        id: {
            type: Sequelize.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        name: {
            type: Sequelize.STRING,
            allowNull: false
        },

        description: {
            type: Sequelize.STRING,
            allowNull: false
        },
        photo: {
            type: Sequelize.STRING,
            allowNull: false
        },
        categoryId: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'categories', // Table name (should match the actual table name in DB)
                key: 'id'
            },

        },
        price: {
            type: Sequelize.INTEGER,
            allowNull: false
        },
    });
    return plant;
};
