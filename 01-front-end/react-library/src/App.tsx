import { Route, Routes } from "react-router-dom";
import "./App.css";
import { Footer } from "./layout/home-page/components/Footer";
import { HomePage } from "./layout/home-page/HomePage";
import { NavigationBar } from "./layout/navigation-bars/NavigationBar";
import { SearchBooksPage } from "./layout/seacrchBookPage/SearchBooksPages";
import { BookCheckoutPage } from "./layout/book-checkout-page/BookCheckoutPage";
import { ReviewListPage } from "./layout/review-list-page/ReviewListPage";
import { AuthProvider } from "./auth/AuthContext";
import { ProtectedPage } from "./layout/protected-page/ProtectedPage";
import { PrivateRoute } from "./auth/PrivateRoute";
import { ShelfPage } from "./layout/shelf-page/ShelfPage";
import { MessagePage } from "./layout/messages-page/MessagesPage";
import { AdminMessagesPage } from "./layout/admin-page/AdminMessagesPage";

function App() {
  return (
    <AuthProvider>
      <div className="d-flex flex-column min-vh-100">
        <NavigationBar />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchBooksPage />} />
            <Route path="/checkout/:id" element={<BookCheckoutPage />} />
            <Route path="/reviewList/:bookId" element={<ReviewListPage />} />
            <Route
              path="/protectedpage"
              element={
                <PrivateRoute>
                  <ProtectedPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/shelf"
              element={
                <PrivateRoute>
                  <ShelfPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/messages"
              element={
                <PrivateRoute>
                  <MessagePage />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/messages"
              element={
                <PrivateRoute>
                  <AdminMessagesPage />
                </PrivateRoute>
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App;
