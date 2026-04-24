import { Link, useNavigate } from "react-router-dom";
import { getUser, logout, isLoggedIn } from "../utils/auth";

function Navbar() {
    const navigate = useNavigate();
    const user = getUser();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
            <Link className="navbar-brand" to="/">Library Security</Link>

            <div className="ms-auto d-flex gap-2 align-items-center">
                {!isLoggedIn() ? (
                    <>
                        <Link className="btn btn-outline-light btn-sm" to="/intro">Giới thiệu</Link>
                        <Link className="btn btn-success btn-sm" to="/login">Đăng nhập</Link>
                    </>
                ) : (
                    <>
            <span className="text-white">
              {user?.fullName} - <b>{user?.role}</b>
            </span>

                        {user?.role === "bookkeeper" && (
                            <Link className="btn btn-success btn-sm" to="/add">+ Thêm sách</Link>
                        )}

                        <button className="btn btn-danger btn-sm" onClick={handleLogout}>
                            Đăng xuất
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;