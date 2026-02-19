import express from "express";
import path from "path";

import {
  home,
  listBooks,
  search,
  createBook,
  removeBook
} from "./cntrollers/bookController";

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "src/views"));

// ROUTES
app.get("/", home);
app.get("/books", listBooks);
app.get("/books/search", search);
app.post("/books", createBook);
app.post("/books/delete/:bookNo", removeBook);

app.listen(PORT, () => {
  console.log(`Server running http://localhost:${PORT}`);
});
