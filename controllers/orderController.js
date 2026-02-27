import db from "../models/index.js";
const { User, Product, Order, OrderItem } = db;

export const createOder = async (req, res) => {
  const t = await db.sequelize.transaction();
  try {
    const { PName, userId, quantity } = req.body;
    if (!PName || !userId || !quantity || quantity <= 0) {
      await t.rollback();
      return res.json({ success: false, message: "all details are needed." });
    }

    const userIdChecker = await User.findOne({
      where: { Id: userId },
      transaction: t,
    });
    if (!userIdChecker) {
      await t.rollback();
      return res.json({
        success: false,
        message: "user that want to buy product are not found.",
      });
    }

    const pDetails = await Product.findOne({
      where: { name: PName },
      attributes: ["Id", "price", "stock"],
      lock: t.LOCK.UPDATE,
      transaction: t,
    });
    if (!pDetails) {
      return res.json({
        success: false,
        message: "product you want is not found.",
      });
    }
    const productId = pDetails.Id;
    const productPrice = parseFloat(pDetails.price);
    const productStock = pDetails.stock;
    if (productStock <= 0) {
      await t.rollback();
      return res.json({
        success: false,
        message: "the product has already finished.",
      });
    }
    if (quantity > productStock) {
      await t.rollback();
      return res.json({
        success: false,
        message: "the products are not enough.",
      });
    }

    const order = await Order.create(
      {
        userId,
      },
      { transaction: t },
    );
    if (!order) {
      await t.rollback();
      return res.json({
        success: false,
        message: "there is something went wrong.",
      });
    }
    const orderDetail = await Order.findOne({
      where: { userId: userId },
      attributes: ["Id"],
      transaction: t,
    });
    if (!orderDetail) {
      await t.rollback();
      return res.json({
        success: false,
        message: "there is a problem in order id.",
      });
    }
    const orderId = orderDetail.Id;

    const orderItem = await OrderItem.create(
      {
        orderId,
        productId,
        quantity,
      },
      { transaction: t },
    );
    if (!orderItem) {
      await t.rollback();
      return res.json({
        success: false,
        message: "there is a problem in orderItem.",
      });
    }

    await pDetails.update(
      { stock: productStock - quantity },
      { transaction: t },
    );

    await t.commit();
    return res.json({
      success: true,
      message: `order has been created the money you will pay are ${productPrice * quantity}. thank you.`,
    });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};
