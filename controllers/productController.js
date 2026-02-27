import db from "../models/index.js";
const { Product } = db;

export const createProduct = async (req, res) => {
  try {
    const { name, price, stock } = req.body;
    if (!name || !price || !stock) {
      return res.json({ success: false, message: "all details are needed." });
    }

    const data = await Product.create({
      name,
      price,
      stock,
    });
    if (!data) {
      return res.json({
        success: false,
        message: "there is something went wrong",
      });
    }

    return res.json({
      success: true,
      message: "product inserted successfully",
    });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const getProduct = async (req, res) => {
  try {
    const data = await Product.findAll();
    if (!data) {
      return res.json({
        success: false,
        message: "there is something went wrong",
      });
    }

    return res.json(data);
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { name, price, stock } = req.body;
    if (!name || !price || !stock) {
      return res.json({ success: false, message: "all details are needed." });
    }

    const productChecker = await Product.findOne({
      where: { Id: req.params.id },
    });
    if (!productChecker) {
      return res.json({ success: false, message: "product not found" });
    }

    const data = await Product.update(
      {
        name,
        price,
        stock,
      },
      {
        where: { Id: req.params.id },
      },
    );
    if (!data) {
      return res.json({
        success: false,
        message: "there is something went wrong",
      });
    }

    return res.json({ success: true, message: "product updated successfully" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const productChecker = await Product.findOne({
      where: { Id: req.params.id },
    });
    if (!productChecker) {
      return res.json({ success: false, message: "product not found" });
    }

    const data = await Product.destroy({ where: { Id: req.params.id } });
    if (!data) {
      return res.json({
        success: false,
        message: "there is something went wrong",
      });
    }

    return res.json({ success: true, message: "product deleted successfully" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};
