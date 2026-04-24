import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getBookById } from "../api/bookApi";

function BookDetailPage() {
    const { id } = useParams();
    const [book, setBook] = useState(null);

    useEffect(() => {
        const fetchBook = async () => {
            const res = await getBookById(id);
            setBook(res.data);
        };
        fetchBook();
    }, [id]);

    if (!book) return <p className="text-center mt-5">Đang tải...</p>;

    return (
        <div className="container mt-4">
            <div className="card shadow p-4">
                <div className="row">
                    <div className="col-md-4">
                        <img
                            src={book.imageUrl || "https://via.placeholder.com/300x400?text=Book"}
                            alt={book.title}
                            className="img-fluid rounded"
                        />
                    </div>
                    <div className="col-md-8">
                        <h2>{book.title}</h2>
                        <p><strong>Mã sách:</strong> {book.id}</p>
                        <p><strong>Tác giả:</strong> {book.author}</p>
                        <p><strong>Thể loại:</strong> {book.category}</p>
                        <p><strong>Nhà xuất bản:</strong> {book.publisher}</p>
                        <p><strong>Năm xuất bản:</strong> {book.publishedYear}</p>
                        <p><strong>Số lượng:</strong> {book.quantity}</p>
                        <p><strong>Mô tả:</strong> {book.description}</p>

                        <Link to="/" className="btn btn-secondary">Quay lại</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default BookDetailPage;