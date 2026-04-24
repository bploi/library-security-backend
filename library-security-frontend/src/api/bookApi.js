import axios from "axios";

const BOOK_API = "http://localhost:8080/api/books";

export const getAllBooks = () => axios.get(BOOK_API);
export const getBookById = (id) => axios.get(`${BOOK_API}/${id}`);
export const searchBooks = (keyword) => axios.get(`${BOOK_API}/search?keyword=${keyword}`);
export const createBook = (book) => axios.post(BOOK_API, book);
export const updateBook = (id, book) => axios.put(`${BOOK_API}/${id}`, book);
export const deleteBook = (id) => axios.delete(`${BOOK_API}/${id}`);