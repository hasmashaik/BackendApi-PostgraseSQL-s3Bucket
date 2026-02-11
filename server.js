// const express = require("express");
// const bodyParser = require("body-parser");
// require("dotenv").config();

// const categoryRoutes = require("./src/routes/categoryRoutes");
// const subCategoryRoutes = require("./src/routes/subCategoryRoutes");

// const app = express();
// app.use(bodyParser.json());//midvaware

// app.use("/api/categories", categoryRoutes);
// app.use("/api/subcategories", subCategoryRoutes);

// app.listen(process.env.PORT, () => {
//   console.log(`Server running on port ${process.env.PORT}`);
// });

require("dotenv").config();
const app = require("./src/app");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});

