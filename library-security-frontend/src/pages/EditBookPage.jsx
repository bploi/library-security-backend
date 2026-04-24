import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getBookById, updateBook } from "../api/bookApi";

function EditBookPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [book, setBook] = useState({
        title: "",
        author: "",
        category: "",
        publisher: "",
        publishedYear: "",
        quantity: 0,
        description: "",
        imageUrl: ""
    });

    useEffect(() => {
        const fetchBook = async () => {
            const res = await getBookById(id);
            setBook(res.data);
        };
        fetchBook();
    }, [id]);

    const handleChange = (e) => {
        setBook({ ...book, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await updateBook(id, {
                ...book,
                publishedYear: book.publishedYear ? parseInt(book.publishedYear) : null,
                quantity: parseInt(book.quantity)
            });
            alert("Cập nhật thành công");
            navigate("/");
        } catch (error) {
            alert("Cập nhật thất bại");
        }
    };

    return (
        <div className="container mt-4" style={{ maxWidth: "700px" }}>
            <div className="card shadow p-4">
                <h2 className="mb-3">Cập nhật sách</h2>

                <form onSubmit={handleSubmit}>
                    <input className="form-control mb-3" name="title" value={book.title} onChange={handleChange} required />
                    <input className="form-control mb-3" name="author" value={book.author} onChange={handleChange} required />
                    <input className="form-control mb-3" name="category" value={book.category || ""} onChange={handleChange} />
                    <input className="form-control mb-3" name="publisher" value={book.publisher || ""} onChange={handleChange} />
                    <input className="form-control mb-3" name="publishedYear" type="number" value={book.publishedYear || ""} onChange={handleChange} />
                    <input className="form-control mb-3" name="quantity" type="number" value={book.quantity} onChange={handleChange} />
                    <textarea className="form-control mb-3" name="description" value={book.description || ""} onChange={handleChange}></textarea>
                    <input className="form-control mb-3" name="imageUrl" value={book.imageUrl || ""} onChange={handleChange} />

                    <button className="btn btn-primary">Lưu</button>
                </form>
            </div>
        </div>
    );
}

export default EditBookPage;