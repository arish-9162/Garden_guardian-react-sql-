module.exports = (sequelize, Sequelize) => {
    var order_detail = sequelize.define('order_detail', {
        id: {type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true},
        orderId: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'orders',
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
        price: {
            type: Sequelize.INTEGER,
            allowNull: false
        },

    })
    return order_detail;
}