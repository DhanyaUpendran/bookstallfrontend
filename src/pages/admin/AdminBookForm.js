import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createBook, updateBook, getBook } from '../../services/api';
import toast from 'react-hot-toast';
import './Admin.css';

const GENRES = ['Fiction','Non-Fiction','Science','Technology','History','Biography','Self-Help','Children','Fantasy','Mystery','Romance','Thriller','Other'];

const EMPTY_FORM = { title: '', author: '', description: '', price: '', stock: '', genre: '', isbn: '' };

export default function AdminBookForm() {
  const { id }    = useParams(); // if id exists → edit mode
  const navigate  = useNavigate();
  const isEdit    = !!id;

  const [form, setForm]       = useState(EMPTY_FORM);
  const [image, setImage]     = useState(null);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);

  // Load book data for edit
  useEffect(() => {
    if (!isEdit) return;
    getBook(id).then(res => {
      const b = res.data.book;
      setForm({ title: b.title, author: b.author, description: b.description || '', price: b.price, stock: b.stock, genre: b.genre, isbn: b.isbn || '' });
      if (b.coverImage?.url) setPreview(b.coverImage.url);
    }).catch(() => toast.error('Could not load book'))
      .finally(() => setFetching(false));
  }, [id, isEdit]);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleImage = e => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => { if (v !== '') fd.append(k, v); });
      if (image) fd.append('coverImage', image);

      if (isEdit) {
        await updateBook(id, fd);
        toast.success('Book updated!');
      } else {
        await createBook(fd);
        toast.success('Book added!');
      }
      navigate('/admin/books');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="loader-wrap"><div className="spinner" /></div>;

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">{isEdit ? 'Edit Book' : 'Add New Book'}</h1>
        <p className="page-subtitle">{isEdit ? 'Update book details' : 'Add a new book to the catalog'}</p>

        <div className="book-form-layout">
          {/* Form */}
          <form className="card book-form-card" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Title *</label>
                <input className="form-control" name="title" value={form.title} onChange={handleChange} placeholder="Book title" required />
              </div>
              <div className="form-group">
                <label>Author *</label>
                <input className="form-control" name="author" value={form.author} onChange={handleChange} placeholder="Author name" required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Price (₹) *</label>
                <input className="form-control" name="price" type="number" min="0" step="0.01" value={form.price} onChange={handleChange} placeholder="299.00" required />
              </div>
              <div className="form-group">
                <label>Stock *</label>
                <input className="form-control" name="stock" type="number" min="0" value={form.stock} onChange={handleChange} placeholder="50" required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Genre *</label>
                <select className="form-control" name="genre" value={form.genre} onChange={handleChange} required>
                  <option value="">Select genre</option>
                  {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              {/* <div className="form-group">
                <label>ISBN</label>
                <input className="form-control" name="isbn" value={form.isbn} onChange={handleChange} placeholder="978-0-..." />
              </div> */}
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea className="form-control" name="description" rows={4} value={form.description} onChange={handleChange} placeholder="A short summary of the book..." />
            </div>

            <div className="form-actions">
              <button type="button" className="btn btn-ghost" onClick={() => navigate('/admin/books')}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Saving…' : isEdit ? '✓ Update Book' : '+ Add Book'}
              </button>
            </div>
          </form>

          {/* Cover image */}
          <div className="card book-form-cover-card">
            <h3>Cover Image</h3>
            <div className="cover-preview">
              {preview
                ? <img src={preview} alt="Cover preview" className="cover-preview-img" />
                : <div className="cover-preview-empty"><span>📖</span><p>No image selected</p></div>
              }
            </div>
            <label className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', marginTop: '1rem', cursor: 'pointer' }}>
              📷 {preview ? 'Change Image' : 'Upload Cover'}
              <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImage} />
            </label>
            <p className="cover-hint">JPG, PNG, WebP · Max 5MB · Recommended: 400×600px</p>
          </div>
        </div>
      </div>
    </div>
  );
}
