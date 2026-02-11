// const express = require("express");
// const router = express.Router();
// const controller = require("../../controllers/subCategoryController");

// router.post("/", controller.createSubCategory);
// router.get("/", controller.getSubCategories);
// router.put("/:id", controller.updateSubCategory);
// router.delete("/:id", controller.deleteSubCategory);

// module.exports = router;

const express = require("express");
const router = express.Router();
const controller = require("../controllers/subCategoryController");

router.post("/", controller.createSubCategory);
router.get("/", controller.getSubCategories);
router.put("/:id", controller.updateSubCategory);
router.delete("/:id", controller.deleteSubCategory);

module.exports = router;
