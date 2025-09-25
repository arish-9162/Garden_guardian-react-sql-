module.exports = (sequelize, Sequelize) =>
{
    const problem = sequelize.define('problem',
        {
            id: {
                type: Sequelize.INTEGER,
                autoIncrement: true,
                primaryKey: true
            },
            issue: {
                type: Sequelize.STRING,
                allowNull: false
            },
            description: {
                type: Sequelize.TEXT,
                allowNull: true
            },
            solution: {
                type: Sequelize.TEXT,
                allowNull: true
            },
            plantId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'plants',
                    key: 'id'
                }
            },
    });

    return problem;
};