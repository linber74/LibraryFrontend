import { apiGet, apiPost, apiDelete, apiPut } from "./client";

async function getBooks() {
  return apiGet("/books");
}

async function getBookById(id) {
  return apiGet("/books/" + id);
}

async function addBook(bookRequest, allowDuplicate = false) {
  const path = "/books" + (allowDuplicate ? "?allowDuplicate=true" : "");
  return apiPost(path, bookRequest);
}

async function updateBook(id, bookRequest, allowDuplicate = false) {
  const path = "/books/" + id + (allowDuplicate ? "?allowDuplicate=true" : "");
  return apiPut(path, bookRequest);
}

async function deleteBook(id) {
  return apiDelete("/books/" + id);
}

async function searchByAuthor(author) {
  return apiGet("/books/search/author?author=" + author);
}

async function getAllAuthors() {
  return apiGet("/books/authors");
}

async function searchByFormat(bookFormat) {
  return apiGet("/books/search/format?bookFormat=" + bookFormat);
}

async function searchByFanficType(fanficType) {
  return apiGet("/books/search/fanfictype?fanficType=" + fanficType);
}

async function searchByFandom(fandom) {
  return apiGet("/books/search/fandom?fandom=" + fandom);
}

async function getAllFandoms() {
  return apiGet("/books/fandoms");
}

export {
  getBooks,
  getBookById,
  addBook,
  updateBook,
  deleteBook,
  searchByAuthor,
  searchByFormat,
  searchByFanficType,
  searchByFandom,
  getAllAuthors,
  getAllFandoms,
};
