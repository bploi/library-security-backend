import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createBook } from "../api/bookApi";

function AddBookPage() {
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

    const handleChange = (e) => {
        setBook({ ...book, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await createBook({
                ...book,
                publishedYear: book.publishedYear ? parseInt(book.publishedYear) : null,
                quantity: parseInt(book.quantity)
            });
            alert("Thêm sách thành công");
            navigate("/");
        } catch (error) {
            alert("Thêm sách thất bại");
        }
    };

    return (
        <div className="container mt-4" style={{ maxWidth: "700px" }}>
            <div className="card shadow p-4">
                <h2 className="mb-3">Thêm sách</h2>

                <form onSubmit={handleSubmit}>
                    <input className="form-control mb-3" name="title" placeholder="Tên sách" onChange={handleChange} required />
                    <input className="form-control mb-3" name="author" placeholder="Tác giả" onChange={handleChange} required />
                    <input className="form-control mb-3" name="category" placeholder="Thể loại" onChange={handleChange} />
                    <input className="form-control mb-3" name="publisher" placeholder="Nhà xuất bản" onChange={handleChange} />
                    <input className="form-control mb-3" name="publishedYear" type="number" placeholder="Năm xuất bản" onChange={handleChange} />
                    <input className="form-control mb-3" name="quantity" type="number" placeholder="Số lượng" onChange={handleChange} />
                    <textarea className="form-control mb-3" name="description" placeholder="Mô tả" onChange={handleChange}></textarea>
                    <input className="form-control mb-3" name="imageUrl" placeholder="URL ảnh" onChange={handleChange} />

                    <button className="btn btn-primary">Lưu</button>
                </form>
            </div>
        </div>
    );
}

export default AddBookPage;