const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");

const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      {
        id: admin._id,
        email: admin.email
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email
      }
    });
  } catch (error) {
    res.status(500).json({ message: "Login failed" });
  }
};

const createDefaultAdmin = async (req, res) => {
  try {
    const existingAdmin = await Admin.findOne({ email: "admin@gmail.com" });

    if (existingAdmin) {
      return res.status(200).json({ message: "Default admin already exists" });
    }

    const hashedPassword = await bcrypt.hash("123456", 10);

    const admin = await Admin.create({
      name: "Main Admin",
      email: "admin@gmail.com",
      password: hashedPassword
    });

    res.status(201).json({
      message: "Default admin created successfully",
      admin: {
        email: admin.email,
        password: "123456"
      }
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to create default admin" });
  }
};

module.exports = {
  loginAdmin,
  createDefaultAdmin
};