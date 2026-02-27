export default (Sequelize, DataTypes) => {
  const Order = Sequelize.define(
    "Order",
    {
      Id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: "orders",
      timestamps: true,
    },
  );

  Order.associate = (models) => {
    Order.belongsTo(models.User, {
      foreignKey: "userId",
      as: "user",
    });

    Order.hasMany(models.OrderItem, {
      foreignKey: "orderId",
      as: "items",
    });
  };

  return Order;
};
