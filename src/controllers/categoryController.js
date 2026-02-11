// // const db = require("../config/db");

// // // CREATE
// // exports.createCategory = async (req, res) => {
// //   const { name, description } = req.body;
// //   await db.query(
// //     "INSERT INTO categories (name, description) VALUES ($1, $2)",
// //     [name, description]
// //   );
// //   res.json({ message: "Category created" });
// // };

// // // READ
// // exports.getCategories = async (req, res) => {
// //   const result = await db.query("SELECT * FROM categories");
// //   res.json(result.rows);
// // };

// // // UPDATE
// // exports.updateCategory = async (req, res) => {
// //   const { id } = req.params;
// //   const { name, description } = req.body;

// //   await db.query(
// //     "UPDATE categories SET name=$1, description=$2 WHERE id=$3",
// //     [name, description, id]
// //   );
// //   res.json({ message: "Category updated" });
// // };

// // // DELETE
// // exports.deleteCategory = async (req, res) => {
// //   const { id } = req.params;
// //   await db.query("DELETE FROM categories WHERE id=$1", [id]);
// //   res.json({ message: "Category deleted" });
// // };

// const db = require("../config/db");

// // CREATE CATEGORY WITH IMAGE
// exports.createCategory = async (req, res) => {
//   try {
//     const { name, description } = req.body;
//     const image_url = req.file ? req.file.location : null;

//     await db.query(
//       "INSERT INTO categories (name, description, image_url) VALUES ($1, $2, $3)",
//       [name, description, image_url]
//     );

//     res.json({ message: "Category created successfully" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // READ
// exports.getCategories = async (req, res) => {
//   const result = await db.query("SELECT * FROM categories");
//   res.json(result.rows);
// };

// // UPDATE CATEGORY
// exports.updateCategory = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { name, description } = req.body;
//     const image_url = req.file ? req.file.location : null;

//     await db.query(
//       `UPDATE categories
//        SET name=$1, description=$2, image_url=COALESCE($3, image_url)
//        WHERE id=$4`,
//       [name, description, image_url, id]
//     );

//     res.json({ message: "Category updated" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // DELETE
// exports.deleteCategory = async (req, res) => {
//   const { id } = req.params;
//   await db.query("DELETE FROM categories WHERE id=$1", [id]);
//   res.json({ message: "Category deleted" });
// };

exports.createCategory = async (req, res) => {
  res.json({ message: "Create category works" });
};

exports.getCategories = async (req, res) => {
  res.json({ message: "Get categories works" });
};

exports.updateCategory = async (req, res) => {
  res.json({ message: "Update works" });
};

exports.deleteCategory = async (req, res) => {
  res.json({ message: "Delete works" });
};
