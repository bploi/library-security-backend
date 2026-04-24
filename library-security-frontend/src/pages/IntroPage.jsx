import { Link } from "react-router-dom";

function IntroPage() {
    return (
        <div className="container mt-5">
            <div className="card shadow p-4">
                <h2>Giới thiệu hệ thống</h2>
                <p>
                    Đây là ứng dụng quản lý sách dùng Spring Boot REST API và React JS Vite.
                </p>
                <p>
                    Người dùng chưa đăng nhập chỉ được xem trang đăng nhập và trang giới thiệu.
                </p>
                <p>
                    Student được xem và tìm kiếm sách. Bookkeeper có toàn quyền quản lý sách.
                </p>

                <Link to="/login" className="btn btn-primary mt-3" style={{ width: "200px" }}>
                    Đi đến đăng nhập
                </Link>
            </div>
        </div>
    );
}

export default IntroPage;