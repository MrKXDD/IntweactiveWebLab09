import { Request, Response } from "express";
import {
  readBooks,
  addBook,
  searchBooks,
  deleteBook
} from "../services/bookFileDb";

// HOME PAGE
export function home(req: Request, res: Response) {
  res.render("home");
}

// LIST BOOKS
export function listBooks(req: Request, res: Response) {
  const books = readBooks();
  res.render("books", { books });
}

// SEARCH BOOKS
export function search(req: Request, res: Response) {
  const keyword = (req.query.name as string || "").trim();

  const books = keyword
    ? searchBooks(keyword)
    : [];

  res.render("search", { books, keyword });
}

// ADD BOOK
export function createBook(req: Request, res: Response) {

  const bookName = req.body.bookName?.trim();

  if (!bookName) {
    return res.status(400).send("Book name required");
  }

  addBook(bookName);

  // REQUIRED BY LAB
  return res.redirect("/books");
}

export function removeBook(req: Request, res: Response) {
  const bookNo = Number(req.params.bookNo);

  deleteBook(bookNo);

  res.redirect("/books");
}
