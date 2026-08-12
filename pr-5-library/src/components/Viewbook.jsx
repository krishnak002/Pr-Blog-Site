import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Viewbook = ({ list, handleDelete, handleEdit }) => {

    const [search, setSearch] = useState('');
    const [data, setData] = useState([]);
    const [page, setPage] = useState(1);
    const [limit] = useState(5);
    const [sortOrder, setSortOrder] = useState("");

    const navigate = useNavigate();

    let first_index = (page - 1) * limit;
    let last_index = first_index + limit;
    let total_page = Math.ceil(data.length / limit);

    useEffect(() => {
        let filterdata = list.filter(value =>
            value.title.toLowerCase().includes(search.toLowerCase())
        );
        setData(search ? filterdata : list);
        setPage(1);
    }, [search, list]);

    const handleSortChange = (order) => {
        setSortOrder(order);

        let sorted = [...data];

        if (order === "asc") {
            sorted.sort((a, b) => a.title.localeCompare(b.title));
        } else {
            sorted.sort((a, b) => b.title.localeCompare(a.title));
        }

        setData(sorted);
    };

    return (
        <div className="container mt-5">

            {/* Search + Sort */}
            <div className="row mb-3">
                <div className="col-6">
                    <input
                        type="search"
                        className="form-control"
                        placeholder="Search..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="col-6">
                    <select
                        className="form-select"
                        value={sortOrder}
                        onChange={(e) => handleSortChange(e.target.value)}
                    >
                        <option value="">Sort</option>
                        <option value="asc">A-Z</option>
                        <option value="desc">Z-A</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Price</th>
                        <th>Category</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        data.length > 0 ? (
                            data.slice(first_index, last_index).map((item, index) => (
                                <tr key={item.id}>
                                    <td>{first_index + index + 1}</td>
                                    <td>{item.title}</td>
                                    <td>{item.author}</td>
                                    <td>{item.price}</td>
                                    <td>{item.category}</td>
                                    <td>
                                        <button
                                            className="btn btn-danger btn-sm me-2"
                                            onClick={() => handleDelete(item.id)}
                                        >
                                            Delete
                                        </button>

                                        <button
                                            className="btn btn-warning btn-sm"
                                            onClick={() => {
                                                handleEdit(item.id);
                                                navigate('/Addbook');
                                            }}
                                        >
                                            Edit
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="text-center">
                                    No Data
                                </td>
                            </tr>
                        )
                    }
                </tbody>
            </table>

            {/* Pagination */}
            <div className="d-flex justify-content-center">
                <ul className="pagination">

                    <li className={`page-item ${page === 1 && "disabled"}`}>
                        <button className="page-link" onClick={() => setPage(page - 1)}>Prev</button>
                    </li>

                    {
                        [...Array(total_page)].map((_, i) => (
                            <li key={i} className={`page-item ${page === i + 1 && "active"}`}>
                                <button className="page-link" onClick={() => setPage(i + 1)}>
                                    {i + 1}
                                </button>
                            </li>
                        ))
                    }

                    <li className={`page-item ${page === total_page && "disabled"}`}>
                        <button className="page-link" onClick={() => setPage(page + 1)}>Next</button>
                    </li>

                </ul>
            </div>

        </div>
    );
};

export default Viewbook;