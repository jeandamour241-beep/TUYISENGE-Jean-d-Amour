import db from "../models/index.js";
const { User } = db;

export const createUser = async (req, res) => {
  try {
    const { name, email, phone, address } = req.body;
    if (!name || !email || !phone || !address) {
      return res.json({
        success: false,
        message: "please your details are needed.",
      });
    }

    const emailChecker = await User.findOne({ where: { email: email } });
    if (emailChecker) {
      return res.json({
        success: false,
        message: "your email is already used",
      });
    }

    const data = await User.create({
      name,
      email,
      phone,
      address,
    });

    if (!data) {
      return res.json({
        success: false,
        message: "there is something went wrong.",
      });
    }

    return res.json({
      success: true,
      message: "your data inserted successfully.",
    });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};
