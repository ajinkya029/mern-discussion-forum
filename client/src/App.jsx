import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import NewDiscussion from "./pages/NewDiscussion";
import Discussion from "./pages/Discussion";
function NotFound() {
  return (
    <main className="narrow-page">
      <h1>Page not found</h1>
      <a href="/">Return home</a>
    </main>
  );
}
export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Auth mode="login" />} />
        <Route path="/register" element={<Auth mode="register" />} />
        <Route
          path="/new"
          element={
            <ProtectedRoute>
              <NewDiscussion />
            </ProtectedRoute>
          }
        />
        <Route path="/discussion/:id" element={<Discussion />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <footer className="footer">
        Made for curious minds.{" "}
        <span>© {new Date().getFullYear()} Forumly</span>
      </footer>
    </>
  );
}
