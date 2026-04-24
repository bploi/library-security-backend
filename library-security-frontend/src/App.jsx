import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import IntroPage from "./pages/IntroPage";
import BookListPage from "./pages/BookListPage";
import BookDetailPage from "./pages/BookDetailPage";
import AddBookPage from "./pages/AddBookPage";
import EditBookPage from "./pages/EditBookPage";

function App() {
  return (
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/intro" element={<IntroPage />} />

          <Route
              path="/"
              element={
                <ProtectedRoute allowRoles={["student", "bookkeeper"]}>
                  <BookListPage />
                </ProtectedRoute>
              }
          />

          <Route
              path="/detail/:id"
              element={
                <ProtectedRoute allowRoles={["student", "bookkeeper"]}>
                  <BookDetailPage />
                </ProtectedRoute>
              }
          />

          <Route
              path="/add"
              element={
                <ProtectedRoute allowRoles={["bookkeeper"]}>
                  <AddBookPage />
                </ProtectedRoute>
              }
          />

          <Route
              path="/edit/:id"
              element={
                <ProtectedRoute allowRoles={["bookkeeper"]}>
                  <EditBookPage />
                </ProtectedRoute>
              }
          />

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
  );
}

export default App;