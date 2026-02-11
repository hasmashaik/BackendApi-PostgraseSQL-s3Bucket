// const db = require("../config/db");

// // CREATE
// exports.createSubCategory = async (req, res) => {
//   const { category_id, name, description } = req.body;

//   await db.query(
//     "INSERT INTO subcategories (category_id, name, description) VALUES ($1, $2, $3)",
//     [category_id, name, description]
//   );
//   res.json({ message: "Subcategory created" });
// };

// // READ (JOIN)
// exports.getSubCategories = async (req, res) => {
//   const result = await db.query(`
//     SELECT s.*, c.name AS category_name
//     FROM subcategories s
//     JOIN categories c ON s.category_id = c.id
//   `);
//   res.json(result.rows);
// };

// // UPDATE
// exports.updateSubCategory = async (req, res) => {
//   const { id } = req.params;
//   const { name, description } = req.body;

//   await db.query(
//     "UPDATE subcategories SET name=$1, description=$2 WHERE id=$3",
//     [name, description, id]
//   );
//   res.json({ message: "Subcategory updated" });
// };

// // DELETE
// exports.deleteSubCategory = async (req, res) => {
//   const { id } = req.params;
//   await db.query("DELETE FROM subcategories WHERE id=$1", [id]);
//   res.json({ message: "Subcategory deleted" });
// };

const db = require("../config/db");
const uploadToS3 = require("../utils/s3Upload");

// CREATE SUBCATEGORY
exports.createSubCategory = async (req, res) => {
  try {
    const { category_id, name, description, items_count, display_order, status } = req.body;

    let imageUrl = null;
    if (req.file) {
      imageUrl = await uploadToS3(req.file, "subcategories");
    }

    await db.query(
      `INSERT INTO subcategories
       (category_id, name, description, image_url, items_count, display_order, status)
       VALUES ($1,$2,$3,$4,$5,$6,$7)`,
      [category_id, name, description, imageUrl, items_count, display_order, status]
    );

    res.json({ message: "Subcategory created" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Subcategory create failed" });
  }
};

// UPDATE SUBCATEGORY
exports.updateSubCategory = async (req, res) => {
  const { id } = req.params;
  const { name, description, items_count, display_order, status } = req.body;

  let imageUrl = null;
  if (req.file) {
    imageUrl = await uploadToS3(req.file, "subcategories");
  }

  await db.query(
    `UPDATE subcategories
     SET name=$1, description=$2, items_count=$3,
         display_order=$4, status=$5,
         image_url=COALESCE($6,image_url)
     WHERE id=$7`,
    [name, description, items_count, display_order, status, imageUrl, id]
  );

  res.json({ message: "Subcategory updated" });
};

// DELETE SUBCATEGORY
exports.deleteSubCategory = async (req, res) => {
  await db.query("DELETE FROM subcategories WHERE id=$1", [req.params.id]);
  res.json({ message: "Subcategory deleted" });
};
