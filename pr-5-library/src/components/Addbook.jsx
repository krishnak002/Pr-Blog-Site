import React from 'react';

const Addbook = ({ handleChange, handleSubmit, book, editId }) => {
  return (
    <div className="container">
      <div className="row justify-content-center mt-5">
        <div className='col-8'>
          <h3 className="form-title">
            {editId ? "Edit Book" : "Add New Book"}
          </h3>

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label">Title</label>
              <input
                type="text"
                name='title'
                className="form-control"
                value={book.title || ''}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Author</label>
              <input
                type="text"
                name='author'
                className="form-control"
                value={book.author || ''}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Price</label>
              <input
                type="number"
                name='price'
                className="form-control"
                value={book.price || ''}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Category</label>
              <select
                className="form-select"
                name='category'
                value={book.category || ''}
                onChange={handleChange}
              >
                <option value="">Select Category</option>
                <option>Fiction</option>
                <option>Education</option>
                <option>Comics</option>
                <option>Biography</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary w-100">
              {editId ? "Update Book" : "Add Book"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Addbook;