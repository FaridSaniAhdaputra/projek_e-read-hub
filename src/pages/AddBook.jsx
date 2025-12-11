import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { addBook } from "../services/bookService";
import { useToast } from "../context/ToastContext";
import "./AddBook.css";

function AddBook({ userRole }) {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    cover_path: "",
    pdf_path: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!userRole || userRole !== "admin") {
      navigate("/");
      showToast("Akses ditolak: hanya admin", "error");
    }
  }, [userRole, navigate]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.title || !form.pdf_path) {
      setError("Judul dan PDF wajib diisi");
      return;
    }

    try {
      setLoading(true);
      await addBook(form);
      showToast("✅ Buku berhasil ditambahkan", "success");
      navigate("/");
    } catch (err) {
      console.error(err);
      setError("❌ Gagal menambahkan buku");
      showToast("❌ Gagal menambahkan buku", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-book-container">
      <h2>📚 Tambah Buku Baru</h2>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit} className="add-book-form">
        <input
          type="text"
          name="title"
          placeholder="Judul Buku"
          value={form.title}
          onChange={handleChange}
        />
        <input
          type="text"
          name="author"
          placeholder="Penulis"
          value={form.author}
          onChange={handleChange}
        />
        <input
          type="text"
          name="category"
          placeholder="Kategori"
          value={form.category}
          onChange={handleChange}
        />
        <input
          type="text"
          name="cover_path"
          placeholder="URL Cover Buku"
          value={form.cover_path}
          onChange={handleChange}
        />
        <input
          type="text"
          name="pdf_path"
          placeholder="URL PDF Buku"
          value={form.pdf_path}
          onChange={handleChange}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Menyimpan..." : "Simpan Buku"}
        </button>
      </form>
    </div>
  );
}

export default AddBook;
