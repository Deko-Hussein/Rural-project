// const express = require("express");
// const {
//   getAllProducts,
//   createProduct,
//   deleteProduct,
//   seedProducts,
// } = require("../controllers/productController");
// const protect = require("../middleware/authMiddleware");

// const router = express.Router();

// router.get("/", getAllProducts);
// router.post("/", protect, createProduct);
// router.delete("/:id", protect, deleteProduct);
// router.post("/seed", seedProducts);

// module.exports = router;


const express = require("express");
const {
  getAllProducts,
  createProduct,
  deleteProduct,
  seedProducts,
} = require("../controllers/productController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getAllProducts);
router.post("/", protect, createProduct);
router.delete("/:id", protect, deleteProduct);
router.post("/seed", seedProducts);

module.exports = router;