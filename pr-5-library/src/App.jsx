import React, { useEffect, useState } from 'react';
import Header from './Header';
import { Route, Routes, useNavigate } from 'react-router-dom';
import Addbook from './components/Addbook';
import Viewbook from './components/Viewbook';
import Home from './Home';

const App = () => {

  const [book, setBook] = useState({});
  const [list, setList] = useState([]);
  const [editId, setEditID] = useState(null);

  const navigate = useNavigate();

  const handleChange = (e) => {
    let { name, value } = e.target;
    setBook({ ...book, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newList;

    if (editId == null) {
      newList = [...list, { ...book, id: Date.now() }];
    } else {
      newList = list.map(item =>
        item.id === editId ? { ...book, id: editId } : item
      );
    }

    setList(newList);
    localStorage.setItem('book', JSON.stringify(newList));

    setBook({});
    setEditID(null);

    navigate('/Viewbook');
  };

  const handleDelete = (id) => {
    let newList = list.filter(item => item.id !== id);
    setList(newList);
    localStorage.setItem('book', JSON.stringify(newList));
  };

  const handleEdit = (id) => {
    let data = list.find(item => item.id === id);
    setBook(data);
    setEditID(id);
  };

  useEffect(() => {
    const old = JSON.parse(localStorage.getItem('book')) || [];
    setList(old);
  }, []);

  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home list={list} />} />

        <Route path="/Addbook" element={
          <Addbook
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            book={book}
            editId={editId}
          />
        } />

        <Route path="/Viewbook" element={
          <Viewbook
            list={list}
            handleDelete={handleDelete}
            handleEdit={handleEdit}
          />
        } />
      </Routes>
    </>
  );
};

export default App;