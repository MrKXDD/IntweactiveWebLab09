import fs from "fs";
import path from "path";

import { Book } from "../models/Book";

type DbShape = { books: Book[] };

const dbPath = path.join(process.cwd(), "data", "books.json");

// readDb
function readDb(): DbShape {

  // create file if not exists
  if (!fs.existsSync(dbPath)) {

    fs.mkdirSync(path.dirname(dbPath), { recursive: true });

    const initialData: DbShape = { books: [] };

    fs.writeFileSync(
      dbPath,
      JSON.stringify(initialData, null, 2),
      "utf-8"
    );

    return initialData;
  }

  try {
    const data = fs.readFileSync(dbPath, "utf-8");
    return JSON.parse(data) as DbShape;
  } catch (error) {
    console.error("Error reading DB:", error);
    return { books: [] };
  }
}

// writeDb
function writeDb(db: DbShape): void {
  try {
    fs.writeFileSync(
      dbPath,
      JSON.stringify(db, null, 2),
      "utf-8"
    );
  } catch (error) {
    console.error("Error writing books file:", error);
  }
}

// read
export function readBooks(): Book[] {
  return readDb().books;
}

// add
export function addBook(bookName: string): Book {

  const db = readDb();

  const maxBookNo =
    db.books.length > 0
      ? Math.max(...db.books.map(b => b.bookNo))
      : 0;

  const newBook: Book = {
    bookNo: maxBookNo + 1,
    bookName
  };

  db.books.push(newBook);

  writeDb(db);

  return newBook;
}

// delete
export function deleteBook(bookNo: number): boolean {

  const db = readDb();
  const initialLength = db.books.length;

  db.books = db.books.filter(
    book => book.bookNo !== bookNo
  );

  if (db.books.length === initialLength) {
    return false;
  }

  writeDb(db);
  return true;
}

// search
export function searchBooks(keyword: string): Book[] {

  const db = readDb();
  const lowerKeyword = keyword.toLowerCase();

  return db.books.filter(book =>
    book.bookName.toLowerCase().includes(lowerKeyword)
  );
}
