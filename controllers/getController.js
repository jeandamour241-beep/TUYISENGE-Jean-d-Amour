import db from '../models/index.js';
const {User, Product, OrderItem, Order} = db;

export const getData = async (req, res) => {
    try {
        const data = await Order.findAll({
            attributes: [],
            include: [
                {
                    model: User,
                    as: 'user',
                    attributes: ["name", "email", "phone"]
                },
                {
                    model: OrderItem,
                    as: 'items',
                    attributes: ["quantity"],
                    include: {
                        model: Product,
                        as: 'product',
                        attributes: ["name", "price"]
                    }
                }
            ]
        });

        if (!data) {
            return res.json({success: false, message: 'something went wrong.'});
        }

        return res.json(data);

    } catch (error) {
        return res.json({success: false, message: error.message});
    }
}

