import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Document, Page, pdfjs } from "react-pdf";
import "./BacaBuku.css";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

const BacaBuku = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);

  useEffect(() => {
    async function fetchBook() {
      try {
        const res = await fetch(`http://localhost:5000/books/${id}`);
        if (!res.ok) throw new Error("Buku tidak ditemukan");
        const data = await res.json();
        setBook(data);
      } catch (err) {
        console.error(err);
        navigate("/"); // kalau error redirect ke homepage
      }
    }
    fetchBook();
  }, [id, navigate]);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }

  const changePage = (offset) => setPageNumber((prev) => prev + offset);
  const prevPage = () => changePage(-1);
  const nextPage = () => changePage(1);

  if (!book) return <div className="loading">Memuat...</div>;

  return (
    <div className="read-mode-container">
      <div className="read-layout">
        <div className="read-sidebar">
          <div className="sidebar-cover-wrapper">
            <img
              src={book.cover_path}
              alt={book.title}
              className="sidebar-cover"
            />
          </div>
          <div className="sidebar-text">
            <h1 className="sidebar-title">{book.title}</h1>
            <p className="sidebar-author">{book.author}</p>
            <div className="sidebar-meta">
              <span>{book.category}</span>
            </div>
          </div>
        </div>

        <div className="read-content-area">
          <div className="white-paper">
            <div className="pdf-container">
              {book.pdf_path ? (
                <Document
                  file={book.pdf_path}
                  onLoadSuccess={onDocumentLoadSuccess}
                  loading={
                    <div className="loading-text">Sedang memuat PDF...</div>
                  }
                  error={<div className="error-text">Gagal memuat PDF.</div>}
                >
                  <Page
                    pageNumber={pageNumber}
                    renderTextLayer={false}
                    renderAnnotationLayer={false}
                    width={500}
                  />
                </Document>
              ) : (
                <div className="paper-placeholder">
                  <h3>{book.title}</h3>
                  <p>⚠️ File PDF belum tersedia untuk buku ini.</p>
                </div>
              )}
            </div>
            <div className="page-number">
              Halaman {pageNumber} dari {numPages || "--"}
            </div>
          </div>
        </div>

        <div className="read-controls">
          <button
            className="nav-btn up"
            onClick={prevPage}
            disabled={pageNumber <= 1}
          >
            ↑
          </button>
          <button
            className="nav-btn down"
            onClick={nextPage}
            disabled={pageNumber >= numPages}
          >
            ↓
          </button>
        </div>
      </div>
    </div>
  );
};

export default BacaBuku;
