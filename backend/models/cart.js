module.exports = (sequelize, Sequelize) => {
    var carts = sequelize.define('cart', {
        id: {type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true},
        userId: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'users',
                key: 'id'
            }
        },
        plantId: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'plants',
                key: 'id'
            }
        },
        quantity:{
            type:Sequelize.INTEGER,
            allowNull:false
        },

    })
    return carts;
}