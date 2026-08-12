import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <nav className="navbar navbar-dark bg-dark navbar-expand-lg">
            <div className="container">
                <Link className="navbar-brand" to="/">BookStore</Link>

                <div className="navbar-nav ms-auto">
                    <Link className="nav-link" to="/">Home</Link>
                    <Link className="nav-link" to="/Addbook">Add Book</Link>
                    <Link className="nav-link" to="/Viewbook">View Books</Link>
                </div>
            </div>
        </nav>
    );
};

export default Header;