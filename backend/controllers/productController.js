// const Product = require("../models/Product");

// const getAllProducts = async (req, res) => {
//   try {
//     const products = await Product.find().sort({ createdAt: -1 });
//     res.status(200).json(products);
//   } catch (error) {
//     res.status(500).json({ message: "Failed to fetch products" });
//   }
// };

// const createProduct = async (req, res) => {
//   try {
//     const { name, image, price, category, description } = req.body;

//     if (!name || !image || !price || !category || !description) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     const product = await Product.create({
//       name,
//       image,
//       price,
//       category,
//       description,
//     });

//     res.status(201).json(product);
//   } catch (error) {
//     res.status(500).json({ message: "Failed to create product" });
//   }
// };

// const deleteProduct = async (req, res) => {
//   try {
//     const product = await Product.findById(req.params.id);

//     if (!product) {
//       return res.status(404).json({ message: "Product not found" });
//     }

//     await product.deleteOne();
//     res.status(200).json({ message: "Product deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ message: "Failed to delete product" });
//   }
// };

// const seedProducts = async (req, res) => {
//   try {
//     const count = await Product.countDocuments();

//     if (count > 0) {
//       return res.status(200).json({ message: "Products already exist" });
//     }

//     const sampleProducts = [
//       {
//         name: "Fresh Tomato",
//         image:
//           "https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=600",
//         price: "$20",
//         category: "Vegetables",
//         description: "Fresh and healthy tomatoes directly from rural farms.",
//       },
//       {
//         name: "Green Pepper",
//         image:
//           "https://images.pexels.com/photos/5945903/pexels-photo-5945903.jpeg?auto=compress&cs=tinysrgb&w=600",
//         price: "$18",
//         category: "Vegetables",
//         description: "Organic green peppers with natural farm quality.",
//       },
//       {
//         name: "Banana",
//         image:
//           "https://images.pexels.com/photos/2872755/pexels-photo-2872755.jpeg?auto=compress&cs=tinysrgb&w=600",
//         price: "$15",
//         category: "Fruits",
//         description: "Sweet bananas harvested from trusted farmers.",
//       },
//       {
//         name: "Carrot",
//         image:
//           "https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=600",
//         price: "$12",
//         category: "Vegetables",
//         description: "Clean and fresh carrots for daily food supply.",
//       },
//       {
//         name: "Onion",
//         image:
//           "https://images.pexels.com/photos/533342/pexels-photo-533342.jpeg?auto=compress&cs=tinysrgb&w=600",
//         price: "$10",
//         category: "Vegetables",
//         description: "Quality onions delivered from local farms.",
//       },
//       {
//         name: "Watermelon",
//         image:
//           "https://images.pexels.com/photos/1313267/pexels-photo-1313267.jpeg?auto=compress&cs=tinysrgb&w=600",
//         price: "$25",
//         category: "Fruits",
//         description: "Juicy watermelon with natural freshness.",
//       },
//     ];

//     await Product.insertMany(sampleProducts);

//     res.status(201).json({ message: "Products seeded successfully" });
//   } catch (error) {
//     res.status(500).json({ message: "Failed to seed products" });
//   }
// };

// module.exports = {
//   getAllProducts,
//   createProduct,
//   deleteProduct,
//   seedProducts,
// };

const Product = require("../models/Product");

const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch products" });
  }
};

const createProduct = async (req, res) => {
  try {
    const { name, image, price, category, description } = req.body;

    if (!name || !image || !price || !category || !description) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const product = await Product.create({
      name,
      image,
      price,
      category,
      description,
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: "Failed to create product" });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    await product.deleteOne();
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete product" });
  }
};

const seedProducts = async (req, res) => {
  try {
    const count = await Product.countDocuments();

    if (count > 0) {
      return res.status(200).json({ message: "Products already exist" });
    }

    const sampleProducts = [
      {
        name: "Fresh Tomato",
        image:
          "https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=600",
        price: "$20",
        category: "Vegetables",
        description: "Fresh and healthy tomatoes directly from rural farms.",
      },
      {
        name: "Green Pepper",
        image:
          "https://images.pexels.com/photos/5945903/pexels-photo-5945903.jpeg?auto=compress&cs=tinysrgb&w=600",
        price: "$18",
        category: "Vegetables",
        description: "Organic green peppers with natural farm quality.",
      },
      {
        name: "Banana",
        image:
          "https://images.pexels.com/photos/2872755/pexels-photo-2872755.jpeg?auto=compress&cs=tinysrgb&w=600",
        price: "$15",
        category: "Fruits",
        description: "Sweet bananas harvested from trusted farmers.",
      },
    ];

    await Product.insertMany(sampleProducts);

    res.status(201).json({ message: "Products seeded successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to seed products" });
  }
};

module.exports = {
  getAllProducts,
  createProduct,
  deleteProduct,
  seedProducts,
};