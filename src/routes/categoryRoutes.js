// // // const express = require("express");
// // // const router = express.Router();
// // // const controller = require("../../controllers/categoryController");

// // // router.post("/", controller.createCategory);
// // // router.get("/", controller.getCategories);
// // // router.put("/:id", controller.updateCategory);
// // // router.delete("/:id", controller.deleteCategory);

// // // module.exports = router;

// // const express = require("express");
// // const router = express.Router();
// // const controller = require("../controllers/categoryController");

// // router.post("/", controller.createCategory);
// // router.get("/", controller.getCategories);
// // router.put("/:id", controller.updateCategory);
// // router.delete("/:id", controller.deleteCategory);

// // module.exports = router;

// const express = require("express");
// const router = express.Router();
// const upload = require("../middleware/upload");
// const categoryController = require("../controllers/categoryController");

// // CREATE
// router.post(
//   "/",
//   upload.single("image"),
//   categoryController.createCategory
// );

// // READ
// router.get("/", categoryController.getCategories);

// // UPDATE
// router.put(
//   "/:id",
//   upload.single("image"),
//   categoryController.updateCategory
// );

// // DELETE
// router.delete("/:id", categoryController.deleteCategory);

// module.exports = router;

const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
} = require("../controllers/categoryController");

// ✅ ROUTES
router.post("/categories", upload.single("image"), createCategory);
router.get("/categories", getCategories);
router.put("/categories/:id", upload.single("image"), updateCategory);
router.delete("/categories/:id", deleteCategory);

module.exports = router;
