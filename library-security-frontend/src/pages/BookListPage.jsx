import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteBook, getAllBooks, searchBooks } from "../api/bookApi";
import { getUser } from "../utils/auth";

function BookListPage() {
    const [books, setBooks] = useState([]);
    const [keyword, setKeyword] = useState("");
    const user = getUser();

    const loadBooks = async () => {
        const res = await getAllBooks();
        setBooks(res.data);
    };

    useEffect(() => {
        loadBooks();
    }, []);

    const handleSearch = async () => {
        if (!keyword.trim()) {
            loadBooks();
            return;
        }

        const res = await searchBooks(keyword);
        setBooks(res.data);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Bạn có chắc muốn xóa sách này?")) return;

        try {
            await deleteBook(id);
            alert("Xóa thành công");
            loadBooks();
        } catch (error) {
            alert("Xóa thất bại");
        }
    };

    return (
        <div className="container mt-4">
            <h2 className="mb-3 text-center">Danh sách sách</h2>

            <div className="d-flex gap-2 mb-4">
                <input
                    className="form-control"
                    placeholder="Tìm theo tên sách, tác giả, thể loại..."
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                />
                <button className="btn btn-primary" onClick={handleSearch}>Tìm</button>
            </div>

            <div className="row">
                {books.map((book) => (
                    <div className="col-md-4 mb-4" key={book.id}>
                        <div className="card h-100 shadow">
                            <img
                                src={book.imageUrl || "https://via.placeholder.com/300x400?text=Book"}
                                alt={book.title}
                                className="card-img-top"
                                style={{ height: "280px", objectFit: "cover" }}
                            />
                            <div className="card-body">
                                <h5>{book.title}</h5>
                                <p><strong>Tác giả:</strong> {book.author}</p>
                                <p><strong>Thể loại:</strong> {book.category}</p>
                                <p><strong>Số lượng:</strong> {book.quantity}</p>
                            </div>
                            <div className="card-footer d-flex justify-content-between">
                                <Link to={`/detail/${book.id}`} className="btn btn-info btn-sm">Chi tiết</Link>

                                {user?.role === "bookkeeper" && (
                                    <>
                                        <Link to={`/edit/${book.id}`} className="btn btn-warning btn-sm">Sửa</Link>
                                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(book.id)}>
                                            Xóa
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default BookListPage;